// إعداد Firebase العام لموقع Thanawi BH (مشروع thanawi-bh)
// املأ القيم الناقصة من Firebase Console > Project settings > Your apps > Web app.
// هذه القيم عامة بطبيعتها وليست كلمات سر؛ الحماية الحقيقية في firestore.rules.
// لا تضع هنا أي كلمة سر أو مفتاح خدمة (service account).
window.THANAWI_FIREBASE_CONFIG = {
  apiKey: "AIzaSyDPiVE8mTdO4L1aFMMXrRhMbdGkI6Du3FI",
  authDomain: "thanawi-bh.firebaseapp.com",
  projectId: "thanawi-bh",
  messagingSenderId: "1085570675948",
  appId: "1:1085570675948:web:7927730744588139b221c9"
};

// بريد Google الخاص بالمشرف الذي يسمح له بنشر التعديلات وقراءة التسليمات.
// لازم يطابق نفس البريد المكتوب في firestore.rules (دالة isAdmin).
window.THANAWI_ADMIN_EMAIL = "smurtadha2007sr@gmail.com";
