export type Locale = "tr" | "en" | "ar";

export const LOCALES: { id: Locale; label: string }[] = [
  { id: "tr", label: "Türkçe" },
  { id: "en", label: "English" },
  { id: "ar", label: "العربية" },
];

/** Türkçe kaynak metindir; diğer diller aynı anahtarlara sahip olmak zorundadır. */
const tr = {
  brand: "Çamaşırhane",
  "role.talebe": "Talebe",
  "role.camasirci": "Çamaşırcı",
  "role.muhasebeci": "Muhasebeci",
  "shell.logout": "Çıkış",
  "shell.logoutLong": "Çıkış yap",
  "shell.noProfile": "Hesabınız kullanıma açık değil.",
  "shell.noProfileHint": "Lütfen muhasebeci ile iletişime geçin.",
  "theme.toDark": "Koyu moda geç",
  "theme.toLight": "Açık moda geç",
  language: "Dil",

  "status.bekliyor": "Sırada",
  "status.yikaniyor": "Yıkanıyor",
  "status.kurutuluyor": "Kurutuluyor",
  "status.bitti": "Bitti",
  "status.teslim": "Bitti",

  "pw.button": "Şifre",
  "pw.title": "Şifre değiştir",
  "pw.current": "Mevcut şifre",
  "pw.new": "Yeni şifre",
  "pw.again": "Yeni şifre (tekrar)",
  "pw.cancel": "Vazgeç",
  "pw.submit": "Değiştir",
  "pw.success": "Şifreniz değiştirildi.",
  "pw.same": "Yeni şifre mevcut şifreyle aynı olamaz.",
  "pw.minLength": "En az {n} karakter olmalı.",
  "pw.mismatch": "Şifreler eşleşmiyor.",
  "pw.err.wrong": "Mevcut şifre hatalı.",
  "pw.err.tooMany":
    "Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin.",
  "pw.err.network": "Bağlantı hatası. İnternetinizi kontrol edin.",
  "pw.err.generic": "Şifre değiştirilemedi, tekrar deneyin.",

  "photo.deleted": "Fotoğraf silindi.",
  "photo.alt": "İstek fotoğrafı",

  "form.balance": "Bakiyeniz · Talebe No {no}",
  "form.new": "Yeni yıkama isteği",
  "form.lowTitle": "Bakiyeniz azalıyor",
  "form.lowDesc":
    "Sadece {n} yıkamalık bakiyeniz kaldı. Bakiye eklemek için muhasebeciye başvurun.",
  "form.emptyTitle": "Bakiyeniz yetersiz",
  "form.emptyDesc":
    "Yıkama isteği için bakiye eklemek üzere muhasebeciye başvurun.",
  "form.program": "Program",
  "form.temperature": "Sıcaklık",
  "form.spin": "Devir",
  "form.spinValue": "{n} devir",
  "form.softener": "Yumuşatıcım var",
  "form.dry": "Kurutma olsun (+{price})",
  "form.dryProgram": "Kurutma programı",
  "form.photoLabel": "Çamaşır fotoğrafı",
  "form.photoSelectedAlt": "Seçilen fotoğraf",
  "form.photoChange": "Değiştir",
  "form.photoRemove": "Kaldır",
  "form.photoTake": "Fotoğraf çek",
  "form.photoHint":
    "Sadece çamaşırlarınızı çekin. Fotoğrafı çamaşırcı görür, 10 gün sonra silinir.",
  "form.photoReadError": "Fotoğraf okunamadı, başka bir fotoğraf deneyin.",
  "form.note": "Not (isteğe bağlı)",
  "form.notePlaceholder": "Çamaşırcıya iletmek istediğiniz bir not varsa yazın",
  "form.total": "Toplam",
  "form.insufficient":
    "Bakiyeniz yetersiz. Bakiye eklemek için muhasebeciye başvurun.",
  "form.cancel": "Vazgeç",
  "form.submit": "İstek oluştur",
  "form.success": "İsteğiniz alındı.",
  "form.error":
    "İstek oluşturulamadı. Fiyatlar değişmiş olabilir, tekrar deneyin.",
  "form.warnTitle": "Fotoğraf uyarısı",
  "form.warnText":
    "Sadece çamaşırlarınızın fotoğrafını çekin. Yüz, kimlik ve kişisel bilgi içeren görüntüler yüklemeyin. Fotoğrafı yalnızca çamaşırcı görür ve 10 gün sonra otomatik silinir.",
  "form.warnDontShow": "Bir daha gösterme",
  "form.warnOk": "Anladım",
  "img.type": "Sadece fotoğraf yükleyebilirsiniz.",
  "img.size": "Fotoğraf en fazla 15 MB olabilir.",
  "img.big": "Fotoğraf çok büyük, başka bir fotoğraf deneyin.",

  "hist.aria": "Geçmiş",
  "hist.requests": "İsteklerim",
  "hist.balance": "Bakiye geçmişi",
  "hist.noRequests": "Henüz isteğiniz yok.",
  "hist.noTransactions": "Henüz işlem yok.",
  "hist.softener": "Yumuşatıcı",
  "hist.dry": "Kurutma",
  "hist.note": "Not: {note}",
  "hist.topup": "Bakiye yükleme",
  "hist.wash": "Yıkama",
  "hist.refund": "İptal iadesi",
  "hist.refundNote": "Çamaşırcının notu",

  "notif.title": "Çamaşırınız hazır olunca haber verelim",
  "notif.desc":
    "Çamaşırcı çamaşırınızı bitirdiğinde bu cihaza bildirim gönderilir.",
  "notif.enable": "Bildirimleri aç",
  "notif.deniedTitle": "Bildirimler kapalı",
  "notif.denied":
    "Çamaşırınız hazır olduğunda haber alamazsınız. Tarayıcı ayarlarından bu siteye bildirim izni verin.",
  "notif.error": "Bildirimler açılamadı, tekrar deneyin.",
  "install.title": "Ana ekrana ekleyin",
  "install.desc": "Uygulamayı telefonunuzun ana ekranından tek dokunuşla açın.",
  "install.button": "Ana ekrana ekle",
  "install.iosDesc":
    "Safari'de alttaki Paylaş düğmesine dokunun, ardından \"Ana Ekrana Ekle\"yi seçin. iPhone'da bildirimler yalnızca bu şekilde gelir.",
  "install.close": "Kapat",
  "install.iosOtherDesc":
    'Tarayıcınızın Paylaş menüsünü açıp "Ana Ekrana Ekle"yi seçin. iPhone\'da bildirimler yalnızca bu şekilde gelir (iOS 16.4 ve üstü).',
  "install.firefoxDesc":
    'Sağ üstteki menüden (⋮) "Yükle" ya da "Ana ekrana ekle"yi seçin.',
  "install.inappTitle": "Siteyi tarayıcıda açın",
  "install.inappDesc":
    'Bu sayfa bir uygulamanın içinde açıldı; burada ana ekrana ekleme ve bildirimler çalışmaz. Menüden "Tarayıcıda aç"ı seçin ya da bağlantıyı kopyalayıp Safari/Chrome\'a yapıştırın.',
  "install.copy": "Bağlantıyı kopyala",
  "install.copied": "Bağlantı kopyalandı.",

  "tour.help": "Nasıl kullanılır?",
  "tour.next": "İleri",
  "tour.back": "Geri",
  "tour.skip": "Atla",
  "tour.finish": "Başlayalım",
  "tour.step": "{n} / {total}",
  "tour.welcomeTitle": "Çamaşırhaneye hoş geldiniz",
  "tour.welcomeBody":
    "Önce dilinizi seçin, sonra birkaç adımda sitenin nasıl kullanıldığını gösterelim.",
  "tour.langTitle": "Dil",
  "tour.langBody": "Dili istediğiniz zaman buradan değiştirebilirsiniz.",
  "tour.requestTitle": "Bakiye ve yeni istek",
  "tour.requestBody":
    'Bakiyeniz burada görünür; her yıkamada ücret bakiyenizden düşer. Bakiye yüklemek için muhasebeciye başvurun. Çamaşır yıkatmak için "Yeni yıkama isteği"ne dokunun.',
  "tour.formTitle": "İstek oluşturma",
  "tour.formBody":
    "Program, sıcaklık ve devri seçin. İsterseniz kurutma ekleyin ve çamaşırcıya not bırakın. Son olarak çamaşırlarınızın fotoğrafını çekin: fotoğraf zorunludur, yalnızca çamaşırcı görür ve 10 gün sonra silinir.",
  "tour.notifTitle": "Bildirimler",
  "tour.notifBody":
    "Bildirimleri açın; çamaşırınız hazır olunca telefonunuza haber gelir.",
  "tour.historyTitle": "İsteklerim",
  "tour.historyBody":
    'İsteğinizin durumunu buradan takip edin: {flow}. "Bakiye geçmişi" sekmesinde yükleme ve harcamalarınızı görürsünüz.',
  "tour.doneTitle": "Hazırsınız",
  "tour.doneBody":
    'Durum "{done}" olunca çamaşırınızı teslim alabilirsiniz. Bu turu tekrar görmek için üstteki ? düğmesine dokunun.',
};

export type MessageKey = keyof typeof tr;
type Messages = Record<MessageKey, string>;

const en: Messages = {
  brand: "Laundry Room",
  "role.talebe": "Student",
  "role.camasirci": "Laundry staff",
  "role.muhasebeci": "Accountant",
  "shell.logout": "Log out",
  "shell.logoutLong": "Log out",
  "shell.noProfile": "Your account is not active.",
  "shell.noProfileHint": "Please contact the accountant.",
  "theme.toDark": "Switch to dark mode",
  "theme.toLight": "Switch to light mode",
  language: "Language",

  "status.bekliyor": "In queue",
  "status.yikaniyor": "Washing",
  "status.kurutuluyor": "Drying",
  "status.bitti": "Done",
  "status.teslim": "Done",

  "pw.button": "Password",
  "pw.title": "Change password",
  "pw.current": "Current password",
  "pw.new": "New password",
  "pw.again": "New password (again)",
  "pw.cancel": "Cancel",
  "pw.submit": "Change",
  "pw.success": "Your password has been changed.",
  "pw.same": "The new password cannot be the same as the current one.",
  "pw.minLength": "Must be at least {n} characters.",
  "pw.mismatch": "Passwords do not match.",
  "pw.err.wrong": "Current password is incorrect.",
  "pw.err.tooMany": "Too many attempts. Please try again later.",
  "pw.err.network": "Connection error. Check your internet.",
  "pw.err.generic": "Could not change the password, please try again.",

  "photo.deleted": "Photo deleted.",
  "photo.alt": "Request photo",

  "form.balance": "Your balance · Student No {no}",
  "form.new": "New wash request",
  "form.lowTitle": "Your balance is running low",
  "form.lowDesc":
    "You only have enough balance for {n} wash(es). Contact the accountant to add balance.",
  "form.emptyTitle": "Insufficient balance",
  "form.emptyDesc":
    "Contact the accountant to add balance before requesting a wash.",
  "form.program": "Program",
  "form.temperature": "Temperature",
  "form.spin": "Spin",
  "form.spinValue": "{n} rpm",
  "form.softener": "I have fabric softener",
  "form.dry": "Add drying (+{price})",
  "form.dryProgram": "Drying program",
  "form.photoLabel": "Photo of your laundry",
  "form.photoSelectedAlt": "Selected photo",
  "form.photoChange": "Change",
  "form.photoRemove": "Remove",
  "form.photoTake": "Take a photo",
  "form.photoHint":
    "Only photograph your laundry. The laundry staff can see it, and it is deleted after 10 days.",
  "form.photoReadError": "Could not read the photo, try another one.",
  "form.note": "Note (optional)",
  "form.notePlaceholder": "Write a note for the laundry staff if you have one",
  "form.total": "Total",
  "form.insufficient":
    "Insufficient balance. Contact the accountant to add balance.",
  "form.cancel": "Cancel",
  "form.submit": "Create request",
  "form.success": "Your request has been received.",
  "form.error":
    "Could not create the request. Prices may have changed, please try again.",
  "form.warnTitle": "Photo notice",
  "form.warnText":
    "Only photograph your laundry. Do not upload images showing faces, ID documents or personal information. Only the laundry staff can see the photo, and it is deleted automatically after 10 days.",
  "form.warnDontShow": "Don't show again",
  "form.warnOk": "Got it",
  "img.type": "Only photos can be uploaded.",
  "img.size": "The photo can be at most 15 MB.",
  "img.big": "The photo is too large, try another one.",

  "hist.aria": "History",
  "hist.requests": "My requests",
  "hist.balance": "Balance history",
  "hist.noRequests": "You have no requests yet.",
  "hist.noTransactions": "No transactions yet.",
  "hist.softener": "Softener",
  "hist.dry": "Drying",
  "hist.note": "Note: {note}",
  "hist.topup": "Balance top-up",
  "hist.wash": "Wash",
  "hist.refund": "Cancellation refund",
  "hist.refundNote": "Note from the laundry",

  "notif.title": "Get notified when your laundry is ready",
  "notif.desc":
    "You will get a notification on this device when the laundry staff finishes your laundry.",
  "notif.enable": "Turn on notifications",
  "notif.deniedTitle": "Notifications are off",
  "notif.denied":
    "You won't be notified when your laundry is ready. Allow notifications for this site in your browser settings.",
  "notif.error": "Could not turn on notifications, please try again.",
  "install.title": "Add to Home Screen",
  "install.desc": "Open the app from your phone's home screen with one tap.",
  "install.button": "Add to Home Screen",
  "install.iosDesc":
    'In Safari, tap the Share button, then choose "Add to Home Screen". On iPhone, notifications only work this way.',
  "install.close": "Close",
  "install.iosOtherDesc":
    'Open your browser\'s Share menu and choose "Add to Home Screen". On iPhone, notifications only work this way (iOS 16.4 or later).',
  "install.firefoxDesc":
    'Open the menu (⋮) at the top right and choose "Install" or "Add to Home screen".',
  "install.inappTitle": "Open the site in your browser",
  "install.inappDesc":
    'This page was opened inside another app, where adding to the home screen and notifications don\'t work. Choose "Open in browser" from the menu, or copy the link and paste it into Safari/Chrome.',
  "install.copy": "Copy link",
  "install.copied": "Link copied.",

  "tour.help": "How to use",
  "tour.next": "Next",
  "tour.back": "Back",
  "tour.skip": "Skip",
  "tour.finish": "Let's start",
  "tour.step": "{n} / {total}",
  "tour.welcomeTitle": "Welcome to the Laundry Room",
  "tour.welcomeBody":
    "First choose your language, then let us show you how to use the site in a few steps.",
  "tour.langTitle": "Language",
  "tour.langBody": "You can change the language here at any time.",
  "tour.requestTitle": "Balance and new request",
  "tour.requestBody":
    'Your balance is shown here; the price of each wash is deducted from it. Contact the accountant to add balance. Tap "New wash request" to have your laundry washed.',
  "tour.formTitle": "Creating a request",
  "tour.formBody":
    "Choose the program, temperature and spin. Add drying and leave a note for the laundry staff if you like. Finally, take a photo of your laundry: it is required, only the laundry staff can see it, and it is deleted after 10 days.",
  "tour.notifTitle": "Notifications",
  "tour.notifBody":
    "Turn on notifications to get a message on your phone when your laundry is ready.",
  "tour.historyTitle": "My requests",
  "tour.historyBody":
    'Follow the status of your request here: {flow}. The "Balance history" tab shows your top-ups and spending.',
  "tour.doneTitle": "You're all set",
  "tour.doneBody":
    'When the status is "{done}", you can pick up your laundry. Tap the ? button at the top to see this tour again.',
};

const ar: Messages = {
  brand: "المغسلة",
  "role.talebe": "طالب",
  "role.camasirci": "عامل المغسلة",
  "role.muhasebeci": "المحاسب",
  "shell.logout": "خروج",
  "shell.logoutLong": "تسجيل الخروج",
  "shell.noProfile": "حسابك غير مفعّل.",
  "shell.noProfileHint": "يرجى التواصل مع المحاسب.",
  "theme.toDark": "التبديل إلى الوضع الداكن",
  "theme.toLight": "التبديل إلى الوضع الفاتح",
  language: "اللغة",

  "status.bekliyor": "في الانتظار",
  "status.yikaniyor": "قيد الغسل",
  "status.kurutuluyor": "قيد التجفيف",
  "status.bitti": "انتهى",
  "status.teslim": "انتهى",

  "pw.button": "كلمة المرور",
  "pw.title": "تغيير كلمة المرور",
  "pw.current": "كلمة المرور الحالية",
  "pw.new": "كلمة المرور الجديدة",
  "pw.again": "كلمة المرور الجديدة (تأكيد)",
  "pw.cancel": "إلغاء",
  "pw.submit": "تغيير",
  "pw.success": "تم تغيير كلمة المرور.",
  "pw.same": "لا يمكن أن تكون كلمة المرور الجديدة مطابقة للحالية.",
  "pw.minLength": "يجب ألا تقل عن {n} أحرف.",
  "pw.mismatch": "كلمتا المرور غير متطابقتين.",
  "pw.err.wrong": "كلمة المرور الحالية غير صحيحة.",
  "pw.err.tooMany": "محاولات كثيرة جدًا. يرجى المحاولة لاحقًا.",
  "pw.err.network": "خطأ في الاتصال. تحقق من الإنترنت.",
  "pw.err.generic": "تعذّر تغيير كلمة المرور، حاول مرة أخرى.",

  "photo.deleted": "تم حذف الصورة.",
  "photo.alt": "صورة الطلب",

  "form.balance": "رصيدك · رقم الطالب {no}",
  "form.new": "طلب غسيل جديد",
  "form.lowTitle": "رصيدك على وشك النفاد",
  "form.lowDesc":
    "يكفي رصيدك لعدد {n} من مرات الغسيل فقط. راجع المحاسب لإضافة رصيد.",
  "form.emptyTitle": "رصيدك غير كافٍ",
  "form.emptyDesc": "راجع المحاسب لإضافة رصيد قبل طلب الغسيل.",
  "form.program": "البرنامج",
  "form.temperature": "درجة الحرارة",
  "form.spin": "سرعة العصر",
  "form.spinValue": "{n} دورة/د",
  "form.softener": "لدي منعّم أقمشة",
  "form.dry": "أضف التجفيف (+{price})",
  "form.dryProgram": "برنامج التجفيف",
  "form.photoLabel": "صورة الغسيل",
  "form.photoSelectedAlt": "الصورة المختارة",
  "form.photoChange": "تغيير",
  "form.photoRemove": "إزالة",
  "form.photoTake": "التقط صورة",
  "form.photoHint": "صوّر ملابسك فقط. يراها عامل المغسلة وتُحذف بعد 10 أيام.",
  "form.photoReadError": "تعذّرت قراءة الصورة، جرّب صورة أخرى.",
  "form.note": "ملاحظة (اختياري)",
  "form.notePlaceholder": "اكتب ملاحظة لعامل المغسلة إن وجدت",
  "form.total": "الإجمالي",
  "form.insufficient": "رصيدك غير كافٍ. راجع المحاسب لإضافة رصيد.",
  "form.cancel": "إلغاء",
  "form.submit": "إنشاء الطلب",
  "form.success": "تم استلام طلبك.",
  "form.error": "تعذّر إنشاء الطلب. ربما تغيّرت الأسعار، حاول مرة أخرى.",
  "form.warnTitle": "تنبيه بخصوص الصورة",
  "form.warnText":
    "صوّر ملابسك فقط. لا ترفع صورًا تظهر فيها وجوه أو وثائق هوية أو معلومات شخصية. يراها عامل المغسلة فقط وتُحذف تلقائيًا بعد 10 أيام.",
  "form.warnDontShow": "لا تُظهر مرة أخرى",
  "form.warnOk": "فهمت",
  "img.type": "يمكن رفع الصور فقط.",
  "img.size": "الحد الأقصى لحجم الصورة 15 ميغابايت.",
  "img.big": "الصورة كبيرة جدًا، جرّب صورة أخرى.",

  "hist.aria": "السجل",
  "hist.requests": "طلباتي",
  "hist.balance": "سجل الرصيد",
  "hist.noRequests": "لا توجد طلبات بعد.",
  "hist.noTransactions": "لا توجد عمليات بعد.",
  "hist.softener": "منعّم",
  "hist.dry": "تجفيف",
  "hist.note": "ملاحظة: {note}",
  "hist.topup": "شحن الرصيد",
  "hist.wash": "غسيل",
  "hist.refund": "استرداد الإلغاء",
  "hist.refundNote": "ملاحظة من المغسلة",

  "notif.title": "سنُعلمك عندما يجهز غسيلك",
  "notif.desc": "سيصلك إشعار على هذا الجهاز عندما ينتهي عامل المغسلة من غسيلك.",
  "notif.enable": "تفعيل الإشعارات",
  "notif.deniedTitle": "الإشعارات متوقفة",
  "notif.denied":
    "لن يصلك إشعار عندما يجهز غسيلك. اسمح بالإشعارات لهذا الموقع من إعدادات المتصفح.",
  "notif.error": "تعذّر تفعيل الإشعارات، حاول مرة أخرى.",
  "install.title": "أضِف التطبيق إلى الشاشة الرئيسية",
  "install.desc": "افتح التطبيق من الشاشة الرئيسية لهاتفك بلمسة واحدة.",
  "install.button": "إضافة إلى الشاشة الرئيسية",
  "install.iosDesc":
    'في Safari اضغط زر المشاركة ثم اختر "إضافة إلى الشاشة الرئيسية". على iPhone لا تصل الإشعارات إلا بهذه الطريقة.',
  "install.close": "إغلاق",
  "install.iosOtherDesc":
    'افتح قائمة المشاركة في متصفحك واختر "إضافة إلى الشاشة الرئيسية". على iPhone لا تصل الإشعارات إلا بهذه الطريقة (iOS 16.4 أو أحدث).',
  "install.firefoxDesc":
    'افتح القائمة (⋮) في الأعلى واختر "تثبيت" أو "إضافة إلى الشاشة الرئيسية".',
  "install.inappTitle": "افتح الموقع في المتصفح",
  "install.inappDesc":
    'فُتحت هذه الصفحة داخل تطبيق آخر، ولا تعمل هنا الإضافة إلى الشاشة الرئيسية ولا الإشعارات. اختر "فتح في المتصفح" من القائمة، أو انسخ الرابط والصقه في Safari/Chrome.',
  "install.copy": "نسخ الرابط",
  "install.copied": "تم نسخ الرابط.",

  "tour.help": "طريقة الاستخدام",
  "tour.next": "التالي",
  "tour.back": "السابق",
  "tour.skip": "تخطٍّ",
  "tour.finish": "لنبدأ",
  "tour.step": "{n} / {total}",
  "tour.welcomeTitle": "أهلًا بك في المغسلة",
  "tour.welcomeBody":
    "اختر لغتك أولًا، ثم دعنا نوضح لك طريقة استخدام الموقع في خطوات قليلة.",
  "tour.langTitle": "اللغة",
  "tour.langBody": "يمكنك تغيير اللغة من هنا في أي وقت.",
  "tour.requestTitle": "الرصيد وطلب جديد",
  "tour.requestBody":
    'يظهر رصيدك هنا، ويُخصم منه سعر كل غسلة. راجع المحاسب لإضافة رصيد. اضغط "طلب غسيل جديد" لغسل ملابسك.',
  "tour.formTitle": "إنشاء طلب",
  "tour.formBody":
    "اختر البرنامج ودرجة الحرارة وسرعة العصر. أضف التجفيف واترك ملاحظة لعامل المغسلة إن أردت. أخيرًا التقط صورة لغسيلك: الصورة إلزامية، ولا يراها إلا عامل المغسلة، وتُحذف بعد 10 أيام.",
  "tour.notifTitle": "الإشعارات",
  "tour.notifBody": "فعّل الإشعارات ليصلك تنبيه على هاتفك عندما يجهز غسيلك.",
  "tour.historyTitle": "طلباتي",
  "tour.historyBody":
    'تابع حالة طلبك من هنا: {flow}. وفي تبويب "سجل الرصيد" ترى عمليات الشحن والإنفاق.',
  "tour.doneTitle": "كل شيء جاهز",
  "tour.doneBody":
    'عندما تصبح الحالة "{done}" يمكنك استلام غسيلك. اضغط زر ? في الأعلى لمشاهدة هذه الجولة مرة أخرى.',
};

export const messages: Record<Locale, Messages> = { tr, en, ar };
