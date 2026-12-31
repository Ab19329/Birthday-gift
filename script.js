
/* =========================
   BACKGROUND STARS
========================= */

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 100; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 3 + "s";

    starsContainer.appendChild(star);
}


/* =========================
   WELCOME SCREEN
========================= */

const startBtn = document.getElementById("startBtn");
const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");

startBtn.addEventListener("click", function () {

    welcome.classList.add("hidden");

    mainContent.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   SCROLL TO LETTER
========================= */

const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", function () {

    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });

});


/* =========================
   LOVE LETTER
========================= */

const letterBtn = document.getElementById("letterBtn");
const letterMessage = document.getElementById("letterMessage");
const letterPreview = document.getElementById("letterPreview");

letterBtn.addEventListener("click", function () {

    const isClosed = letterMessage.classList.contains("hidden");

    letterMessage.classList.toggle("hidden");

    if (isClosed) {

        letterBtn.textContent = "Close My Letter";

        letterPreview.textContent =
            "A message I hope you'll remember.";

    } else {

        letterBtn.textContent = "Read My Letter";

        letterPreview.textContent =
            "There are some things I don't say enough...";

    }

});


/* =========================
   SECRET GIFT
========================= */

const giftBtn = document.getElementById("giftBtn");
const giftIcon = document.getElementById("giftIcon");
const secretMessage = document.getElementById("secretMessage");

giftBtn.addEventListener("click", function () {

    const isClosed = secretMessage.classList.contains("hidden");

    secretMessage.classList.toggle("hidden");

    if (isClosed) {

        giftIcon.textContent = "💝";

        giftBtn.textContent = "Close Your Gift";

        createHearts(window.innerWidth / 2, window.innerHeight / 2);

    } else {

        giftIcon.textContent = "🎁";

        giftBtn.textContent = "Open Your Secret Gift";

    }

});


/* =========================
   FLOATING HEARTS
========================= */

const heartContainer = document.getElementById("heartContainer");

function createHearts(x, y) {

    for (let i = 0; i < 6; i++) {

        const heart = document.createElement("span");

        heart.classList.add("heart-particle");

        heart.textContent = ["♥", "♡", "❤"][
            Math.floor(Math.random() * 3)
        ];

        heart.style.left = (x + Math.random() * 50 - 25) + "px";

        heart.style.top = (y + Math.random() * 30 - 15) + "px";

        heart.style.fontSize = (15 + Math.random() * 20) + "px";

        heartContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2500);

    }

}

// Hearts appear when she clicks the screen.

document.addEventListener("click", function (event) {

    if (
        event.target.closest("button") ||
        event.target.closest("a") ||
        event.target.closest(".memory-image")
    ) {
        createHearts(event.clientX, event.clientY);
    }

});


/* =========================
   IMAGE GALLERY VIEWER
========================= */

const galleryImages = document.querySelectorAll(".memory-image");

const imageModal = document.getElementById("imageModal");

const modalImage = document.getElementById("modalImage");

const closeModal = document.getElementById("closeModal");

galleryImages.forEach(function (image) {

    image.addEventListener("click", function () {

        modalImage.src = image.src;

        modalImage.alt = image.alt;

        imageModal.classList.remove("hidden");

    });

});


function closeImageViewer() {

    imageModal.classList.add("hidden");

    modalImage.src = "";

}

closeModal.addEventListener("click", closeImageViewer);

imageModal.addEventListener("click", function (event) {

    if (event.target === imageModal) {
        closeImageViewer();
    }

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeImageViewer();
    }

});


/* =========================
   CONFETTI CELEBRATION
========================= */

const celebrateBtn = document.getElementById("celebrateBtn");

function createConfetti() {

    for (let i = 0; i < 120; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor = [
            "#a78bfa",
            "#e9d5ff",
            "#c084fc",
            "#ffffff",
            "#f9a8d4"
        ][Math.floor(Math.random() * 5)];

        piece.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        document.body.appendChild(piece);

        setTimeout(function () {
            piece.remove();
        }, 5000);

    }

}

celebrateBtn.addEventListener("click", createConfetti);
