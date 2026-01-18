document.addEventListener("DOMContentLoaded", function() {
    const video = document.getElementById("launch-video");
    const timerElement = document.getElementById("timer");
    const overlay = document.getElementById("launch-overlay");
    
    // موعد التدشين: غداً 7 يناير الساعة 9 مساءً
    const launchDate = new Date("January 7, 2026 21:00:00").getTime();

    // 1. زر كتم/تشغيل الصوت
    window.toggleMute = function() {
        video.muted = !video.muted;
        const icon = document.querySelector(".mute-btn i");
        icon.className = video.muted ? "fas fa-volume-mute" : "fas fa-volume-up";
    };

    // 2. زر إعادة تشغيل المقطع
    window.restartVideo = function() {
        video.currentTime = 0;
        video.play();
    };

    // 3. الزر المخفي للتخطي (بكلمة سر)
    window.secretBypass = function() {
        const password = prompt("أدخل رمز تخطي التدشين الإداري:");
        if (password === "LSPD99") { // يمكنك تغيير الرقم السري هنا
            unlockSystem();
        } else {
            alert("رمز خاطئ، سيتم تسجيل المحاولة.");
        }
    };

    function unlockSystem() {
        localStorage.setItem("isLaunched", "true");
        overlay.style.transition = "all 1.5s ease";
        overlay.style.opacity = "0";
        setTimeout(() => {
            overlay.style.display = "none";
            document.body.classList.remove("locked");
        }, 1500);
    }

    // العداد التنازلي
    const timerInterval = setInterval(function() {
        const now = new Date().getTime();
        const distance = launchDate - now;

        if (distance < 0) {
            clearInterval(timerInterval);
            unlockSystem();
            return;
        }

        const h = String(Math.floor((distance % (86400000)) / 3600000)).padStart(2, '0');
        const m = String(Math.floor((distance % 3600000) / 60000)).padStart(2, '0');
        const s = String(Math.floor((distance % 60000) / 1000)).padStart(2, '0');
        timerElement.innerHTML = `${h}:${m}:${s}`;
    }, 1000);

    // التحقق إذا كان التدشين منتهياً سابقاً
    if (localStorage.getItem("isLaunched") === "true") {
        overlay.style.display = "none";
        document.body.classList.remove("locked");
    }
});