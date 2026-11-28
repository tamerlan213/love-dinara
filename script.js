
// ========================================
// РОМАНТИЧЕСКИЙ САЙТ ДЛЯ ДИНАРЫ
// 4 года и 11 месяцев вместе
// ========================================

let letterOpened = false;

// ========================================
// ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ
// ========================================

function showScreen(number) {
    const nextScreen = document.getElementById(
        "screen" + number
    );

    if (!nextScreen) {
        console.error("Экран не найден:", number);
        return;
    }

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    nextScreen.classList.add("active");

    window.scrollTo(0, 0);
}

// ========================================
// ОТКРЫТИЕ ЛЮБОВНОГО ПИСЬМА
// ========================================

function openLetter() {
    if (letterOpened) return;

    letterOpened = true;

    const envelope = document.querySelector(".envelope");

    if (envelope) {
        envelope.classList.add("open");
    }

    // Переход к следующему экрану
    setTimeout(function () {
        showScreen(2);
    }, 900);

    // Включаем музыку
    playMusic();

    // Добавляем сердечки
    for (let i = 0; i < 10; i++) {
        setTimeout(createHeart, i * 100);
    }
}

// ========================================
// ВОСПРОИЗВЕДЕНИЕ МУЗЫКИ
// ========================================

function playMusic() {
    const music = document.getElementById("music");
    const musicBtn = document.getElementById("musicBtn");

    if (!music) return;

    try {
        music.volume = 0.35;

        const result = music.play();

        if (result !== undefined) {
            result.then(function () {
                if (musicBtn) {
                    musicBtn.textContent = "🔊";
                }
            }).catch(function (error) {
                console.warn("Музыка недоступна:", error);

                if (musicBtn) {
                    musicBtn.textContent = "🎵";
                }
            });
        }
    } catch (error) {
        console.warn("Ошибка музыки:", error);
    }
}

// ========================================
// УПРАВЛЕНИЕ МУЗЫКОЙ
// ========================================

function toggleMusic() {
    const music = document.getElementById("music");
    const musicBtn = document.getElementById("musicBtn");

    if (!music) return;

    if (music.paused) {
        playMusic();
    } else {
        music.pause();

        if (musicBtn) {
            musicBtn.textContent = "🔇";
        }
    }
}

// ========================================
// ЛЕТАЮЩИЕ СЕРДЕЧКИ
// ========================================

function createHeart() {
    const container = document.getElementById("hearts");

    if (!container) return;

    // Ограничение количества сердечек
    if (container.children.length >= 35) return;

    const heart = document.createElement("div");

    const symbols = [
        "♥",
        "♡",
        "💕",
        "💗",
        "💖",
        "🌸"
    ];

    heart.className = "heart";

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (Math.random() * 20 + 12) + "px";

    heart.style.pointerEvents = "none";

    const duration = Math.random() * 4 + 5;

    heart.style.animationDuration = duration + "s";

    container.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, duration * 1000);
}

// ========================================
// СОГЛАСИЕ НА ГОДОВЩИНУ
// ========================================

function acceptDate() {

    // Сначала открываем экран поздравления
    showScreen(4);

    // Затем запускаем праздничные эффекты
    for (let i = 0; i < 25; i++) {
        setTimeout(createHeart, i * 80);
    }

    createConfetti();
}

// ========================================
// ПРАЗДНИЧНОЕ КОНФЕТТИ
// ========================================

function createConfetti() {
    const colors = [
        "#ff69b4",
        "#ffb6c1",
        "#e75480",
        "#ffffff",
        "#ff1493",
        "#ffd1dc"
    ];

    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement("div");

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";
        confetti.style.width = "8px";
        confetti.style.height = "12px";
        confetti.style.borderRadius = "3px";
        confetti.style.pointerEvents = "none";
        confetti.style.zIndex = "100";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        document.body.appendChild(confetti);

        const duration = 2000 + Math.random() * 2000;

        if (typeof confetti.animate === "function") {
            confetti.animate(
                [
                    {
                        transform: "translateY(0) rotate(0deg)",
                        opacity: 1
                    },
                    {
                        transform: "translateY(110vh) rotate(720deg)",
                        opacity: 0
                    }
                ],
                {
                    duration: duration,
                    easing: "ease-out",
                    fill: "forwards"
                }
            );
        }

        setTimeout(function () {
            confetti.remove();
        }, duration);
    }
}

// ========================================
// ПОДКЛЮЧЕНИЕ ФУНКЦИЙ К КНОПКАМ
// ========================================

window.openLetter = openLetter;
window.showScreen = showScreen;
window.toggleMusic = toggleMusic;
window.acceptDate = acceptDate;

// ========================================
// ЗАПУСК САЙТА
// ========================================

function initSite() {
    showScreen(1);

    const musicBtn = document.getElementById("musicBtn");

    if (musicBtn) {
        musicBtn.title = "Включить или выключить музыку";
    }

    setInterval(function () {
        if (!document.hidden) {
            createHeart();
        }
    }, 700);

    console.log("Сайт успешно запущен!");
    console.log("Для Динары ❤️");
    console.log("4 года и 11 месяцев вместе");
    console.log("Nan Cakes&Bakes");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSite);
} else {
    initSite();
}
