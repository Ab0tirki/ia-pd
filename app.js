import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
    getDatabase, 
    ref, 
    set, 
    get, 
    child, 
    onValue, 
    remove, 
    push, 
    update,
    onDisconnect,
    serverTimestamp, // إضافة: لجلب وقت السيرفر بدقة في الشات
    onChildAdded     // إضافة: مفيدة لمراقبة الرسائل الجديدة
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAaoVGWI3WkFBth_kdIVGvsSeUcTiBrb44",
  authDomain: "ia-system-32048.firebaseapp.com",
  projectId: "ia-system-32048",
  storageBucket: "ia-system-32048.firebasestorage.app",
  messagingSenderId: "174395840064",
  appId: "1:174395840064:web:c9cb7dc0fafb07fd0f31a5",
  databaseURL: "https://ia-system-32048-default-rtdb.firebaseio.com" 
};

// تهيئة Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// التحقق من حالة الاتصال
const connectedRef = ref(db, ".info/connected");
onValue(connectedRef, (snap) => {
  if (snap.val() === true) {
    console.log("✅ متصل بقاعدة بيانات الشؤون الداخلية");
  } else {
    console.log("❌ انقطع الاتصال بالقاعدة");
  }
});

// تصدير الأدوات (تم إضافة serverTimestamp و onChildAdded للقائمة)
export { 
    db, ref, set, get, child, onValue, remove, push, update, 
    serverTimestamp, onChildAdded, onDisconnect 
};