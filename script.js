// 1. Hiệu ứng hoa mai rơi tự động
setInterval(() => {
    const petal = document.createElement('div');
    petal.classList.add('petal');
    const size = Math.random() * 15 + 10 + 'px';
    petal.style.width = size;
    petal.style.height = size;
    petal.style.left = Math.random() * 100 + 'vw';
    const duration = Math.random() * 5 + 4;
    petal.style.animationDuration = duration + 's';
    document.body.appendChild(petal);
    setTimeout(() => { petal.remove(); }, duration * 1000);
}, 300);

// 2. Khi nhấn nút "Nhận lì xì"
function loiChuc() {
    // Hiện bao lì xì, làm mờ nền
    document.getElementById("lixi-container").style.display = "block";
    document.querySelector(".tet-container").style.opacity = "0.2";
}

// 3. Khi nhấn vào Bao Lì Xì (Mở lì xì)
function openLixi() {
    // Ẩn bao lì xì, hiện lại nền
    document.getElementById("lixi-container").style.display = "none";
    document.querySelector(".tet-container").style.opacity = "1";

    // Phát nhạc
    const audio = document.getElementById("nhacTet");
    if (audio) {
        audio.play().catch(e => console.log("Cần tương tác để phát nhạc"));
    }

    // Bắn pháo hoa liên tục trong 60 giây
    const duration = 60 * 1000;
    const animationEnd = Date.now() + duration;

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);

        const particleCount = 60;
        
        // Bắn từ trái và phải
        confetti({
            particleCount,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff0000', '#ffd700', '#ffffff']
        });
        confetti({
            particleCount,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff0000', '#ffd700', '#00ff00']
        });
    }, 400);

    alert("🧧 Lì xì đã mở! Chúc tập thể 12A1 năm mới đại thắng! 🎆");
}