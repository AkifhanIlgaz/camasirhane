import { FieldValue } from "firebase-admin/firestore";

import { adminAuth, adminDb, adminStorage } from "@/lib/firebase-admin";
import { type PushLocale, type PushText, sendPush } from "@/lib/push-admin";

export const runtime = "nodejs";

/** Çamaşırcının iptal notu için üst sınır (talebe notuyla aynı). */
const NOTE_MAX = 200;

const INTL_TAG: Record<PushLocale, string> = {
  tr: "tr-TR",
  en: "en-US",
  ar: "ar-u-nu-latn",
};

const money = (value: number, locale: PushLocale) =>
  new Intl.NumberFormat(INTL_TAG[locale], {
    style: "currency",
    currency: "TRY",
    currencyDisplay: locale === "tr" ? "symbol" : "narrowSymbol",
  }).format(value);

/** İptal bildirimi; çamaşırcı not yazdıysa metnin sonuna eklenir. */
function cancelledText(
  locale: PushLocale,
  refunded: number,
  note: string,
): PushText {
  const amount = money(refunded, locale);
  const t = {
    tr: {
      title: "Yıkama isteğiniz iptal edildi",
      refund: `${amount} bakiyenize iade edildi.`,
      note: "Çamaşırcının notu",
    },
    en: {
      title: "Your wash request was cancelled",
      refund: `${amount} has been refunded to your balance.`,
      note: "Note from the laundry",
    },
    ar: {
      title: "تم إلغاء طلب الغسيل",
      refund: `تمت إعادة ${amount} إلى رصيدك.`,
      note: "ملاحظة من المغسلة",
    },
  }[locale];
  const lines = [
    refunded > 0 ? t.refund : "",
    note ? `${t.note}: ${note}` : "",
  ].filter(Boolean);

  return { title: t.title, body: lines.join("\n") };
}

const json = (body: object, status = 200) => Response.json(body, { status });

/**
 * Çamaşırcı sıradaki ("bekliyor") bir isteği iptal eder: istek silinir, ücreti talebenin
 * bakiyesine geri yüklenir ve `transactions/{requestId}_iade` kaydı yazılır. Hepsi tek
 * transaction'da yapılır; aynı istek iki kez iade edilemez. İstemci kuralları bakiyeyi
 * çamaşırcıya açmadığı için bu işlem sunucuda yapılır. Ardından isteğin fotoğrafı silinir
 * ve talebeye (varsa çamaşırcının notuyla) bildirim gönderilir.
 */
export async function POST(req: Request) {
  const idToken = req.headers.get("authorization")?.replace(/^Bearer /, "");
  const { requestId, note: rawNote } = (await req.json().catch(() => ({}))) as {
    requestId?: unknown;
    note?: unknown;
  };

  if (!idToken || typeof requestId !== "string" || !requestId) {
    return json({ error: "bad-request" }, 400);
  }
  if (rawNote !== undefined && typeof rawNote !== "string") {
    return json({ error: "bad-request" }, 400);
  }

  const note = (rawNote ?? "").trim().slice(0, NOTE_MAX);

  let callerUid: string;

  try {
    callerUid = (await adminAuth().verifyIdToken(idToken)).uid;
  } catch {
    return json({ error: "unauthenticated" }, 401);
  }

  const db = adminDb();
  const caller = await db.doc(`users/${callerUid}`).get();

  if (caller.get("role") !== "camasirci") {
    return json({ error: "forbidden" }, 403);
  }

  const requestRef = db.doc(`requests/${requestId}`);
  const refundRef = db.doc(`transactions/${requestId}_iade`);

  try {
    const result = await db.runTransaction(async (tx) => {
      const snap = await tx.get(requestRef);

      if (!snap.exists) return { error: "not-found" as const };
      if (snap.get("status") !== "bekliyor") {
        return { error: "not-waiting" as const };
      }

      const uid = snap.get("uid") as string;
      const price = Number(snap.get("price")) || 0;
      const userRef = db.doc(`users/${uid}`);
      const [user, refund] = await Promise.all([
        tx.get(userRef),
        tx.get(refundRef),
      ]);

      if (refund.exists) return { error: "already-refunded" as const };

      tx.delete(requestRef);
      if (price > 0 && user.exists) {
        tx.update(userRef, { balance: FieldValue.increment(price) });
        tx.create(refundRef, {
          uid,
          studentNo: snap.get("studentNo"),
          amount: price,
          type: "iade",
          by: callerUid,
          requestId,
          ...(note ? { note } : {}),
          createdAt: FieldValue.serverTimestamp(),
        });
      }

      return {
        uid,
        userExists: user.exists,
        refunded: user.exists ? price : 0,
      };
    });

    if ("error" in result) return json({ error: result.error }, 409);

    const { uid, userExists, refunded } = result;

    await Promise.all([
      deleteImage(requestId),
      // Bildirim gitmese de iptal geçerlidir.
      userExists
        ? sendPush(uid, (l) => cancelledText(l, refunded, note), {
            requestId,
            link: "/",
          }).catch((e) => console.error(e))
        : null,
    ]);

    return json({ refunded });
  } catch (e) {
    console.error(e);

    return json({ error: "failed" }, 500);
  }
}

/**
 * İptal edilen isteğin fotoğrafını (Storage dosyası + `requestImages` kaydı) siler.
 * Başarısız olursa iptal yine geçerlidir; kayıt kalırsa süresi dolunca panel temizler.
 */
async function deleteImage(requestId: string) {
  try {
    const imageRef = adminDb().doc(`requestImages/${requestId}`);
    const image = await imageRef.get();

    if (!image.exists) return;

    const path = image.get("path") as string | undefined;

    if (path) {
      await adminStorage().bucket().file(path).delete({ ignoreNotFound: true });
    }
    await imageRef.delete();
  } catch (e) {
    console.error(e);
  }
}
