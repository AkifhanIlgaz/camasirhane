import { adminDb, adminMessaging } from "@/lib/firebase-admin";

/** Sadece sunucuda kullanılır. */
export type PushLocale = "tr" | "en" | "ar";
export type PushText = { title: string; body: string };

/** Bu hatalarda token artık geçersizdir ve silinir. */
const STALE_CODES = new Set([
  "messaging/registration-token-not-registered",
  "messaging/invalid-registration-token",
]);

/**
 * Kullanıcının bütün cihazlarına, her cihazın diline göre bildirim gönderir; geçersiz
 * token'ları siler. Gönderilen bildirim sayısını döner, gönderim hatasında fırlatır.
 */
export async function sendPush(
  uid: string,
  text: (locale: PushLocale) => PushText,
  data: Record<string, string>,
) {
  const tokens = await adminDb().collection(`users/${uid}/fcmTokens`).get();

  if (tokens.empty) return 0;

  const result = await adminMessaging().sendEach(
    tokens.docs.map((d) => {
      const locale = d.get("locale") as string;

      return {
        token: d.id,
        notification: text(locale === "en" || locale === "ar" ? locale : "tr"),
        // Bildirime dokununca açılacak sayfa (bkz. public/sw.js).
        data,
      };
    }),
  );

  await Promise.all(
    result.responses.map((r, i) =>
      !r.success && STALE_CODES.has(r.error?.code ?? "")
        ? tokens.docs[i].ref.delete()
        : null,
    ),
  );

  return result.successCount;
}
