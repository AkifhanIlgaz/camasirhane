// Geliştirme hesap değiştiricisi (components/dev-switcher.tsx) için her rolden bir test hesabı açar
// (Auth hesabı + users/{uid} dokümanı). Şifreler rastgele üretilir; hesaplar.csv'ye eklenir ve
// NEXT_PUBLIC_DEV_* değişkenleri olarak .env.local'a yazılır (ikisi de .gitignore'da).
// Admin SDK (FIREBASE_SERVICE_ACCOUNT_KEY) ile çalışır:
//   node --env-file=.env.local scripts/create-dev-users.mjs
// Var olan hesaplar atlanır (şifreleri değiştirilmez).
import { randomInt } from "node:crypto";
import { appendFileSync, existsSync, writeFileSync } from "node:fs";
import { cert, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const CSV = "hesaplar.csv";
const ENV = ".env.local";
const ACCOUNTS = [
  ["muhasebeci", "devmuhasebeci"],
  ["camasirci", "devcamasirci"],
  ["talebe", "devtalebe"],
];

const raw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
if (!raw) {
  console.error("FIREBASE_SERVICE_ACCOUNT_KEY tanımlı değil.");
  process.exit(1);
}

// Karışabilecek karakterler (0/O, 1/l/I) çıkarıldı.
const ALPHABET = "abcdefghijkmnpqrstuvwxyz23456789";
const randomPassword = () =>
  Array.from({ length: 12 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");

initializeApp({ credential: cert(JSON.parse(raw)) });
const auth = getAuth();
const db = getFirestore();

if (!existsSync(CSV)) writeFileSync(CSV, "rol,kullanici_adi,sifre\n");

for (const [role, username] of ACCOUNTS) {
  const password = randomPassword();
  let user;
  try {
    user = await auth.createUser({ email: `${username}@camasirhane.local`, password });
  } catch (err) {
    if (err.code === "auth/email-already-exists") {
      console.log(`Atlandı (zaten var): ${role} ${username}`);
      continue;
    }
    console.error(`Hata (${role} ${username}):`, err.message);
    process.exit(1);
  }

  // Şifreyi önce kaydet; doküman yazımı patlasa bile kaybolmasın.
  appendFileSync(CSV, `${role},${username},${password}\n`);
  const key = role.toUpperCase();
  appendFileSync(
    ENV,
    `NEXT_PUBLIC_DEV_${key}_USERNAME=${username}\nNEXT_PUBLIC_DEV_${key}_PASSWORD=${password}\n`,
  );

  await db.doc(`users/${user.uid}`).set(
    role === "talebe"
      ? { role, username, studentNo: username, balance: 0 }
      : { role, username },
  );
  console.log(`Oluşturuldu: ${role} ${username}`);
}

process.exit(0);
