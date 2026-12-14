
// ===== LOADING ANIMATION =====

const loader = document.getElementById("loader");
const progress = document.getElementById("progress");
const percentage = document.getElementById("percentage");

let loading = 0;

const loadingInterval = setInterval(() => {

    loading += Math.floor(Math.random() * 2) + 1;

    if (loading >= 100) {
        loading = 100;
        clearInterval(loadingInterval);

        setTimeout(() => {
            loader.classList.add("hide");
        }, 500);
    }

    progress.style.width = loading + "%";
    percentage.textContent = loading + "%";

}, 70);

const envelope = document.getElementById("envelope");
const letterContent = document.getElementById("letterContent");
const typing = document.getElementById("typing");

const message = `Hai, seseorang yang selalu punya tempat
spesial di hatiku.

Aku mungkin bukan orang yang sempurna.
Aku juga tidak selalu tahu bagaimana cara
mengungkapkan semua perasaanku.

Tapi satu hal yang ingin kamu tahu,
aku bersyukur karena pernah dipertemukan
dengan seseorang sepertimu.

Terima kasih sudah menjadi bagian
dari cerita hidupku.

Semoga kita selalu punya alasan
untuk tersenyum, saling memahami,
dan menciptakan banyak kenangan indah.

Jangan pernah lupa bahwa kamu
adalah seseorang yang berharga. ♡`;

let opened = false;

envelope.addEventListener("click", () => {
    if (opened) return;

    opened = true;
    envelope.classList.add("open");

    setTimeout(() => {
        letterContent.classList.add("show");

        // TAMPILKAN ALBUM SETELAH SURAT DIBUKA
        showPhotoAlbum();

        letterContent.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        typeWriter();
    }, 1000);
});

let index = 0;

function typeWriter() {
    if (index < message.length) {
        typing.textContent += message.charAt(index);
        index++;

        setTimeout(typeWriter, 35);
    }
}

// MUSIC

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        musicBtn.textContent = "♫ Pause Music";
    } else {
        music.pause();
        musicBtn.textContent = "♫ Play Music";
    }
});

// FLOATING HEARTS

function createHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = "♥";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.color = `hsl(${Math.random() * 80 + 290}, 90%, 70%)`;
    heart.style.fontSize = Math.random() * 15 + 10 + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "10";
    heart.style.opacity = "0.7";
    heart.style.transition = "transform 6s linear, opacity 6s";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
        heart.style.transform =
            `translateY(-110vh) rotate(${Math.random() * 360}deg)`;
        heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 700);

// PHOTO ALBUM
const photoAlbum = document.getElementById("photoAlbum");

function showPhotoAlbum() {
    photoAlbum.classList.add("show");
}


// AUTOMATIC PHOTO SLIDESHOW
const slides = document.querySelectorAll(".slide");
const currentSlide = document.getElementById("currentSlide");

let slideIndex = 0;

function showNextSlide() {
    slides[slideIndex].classList.remove("active");

    slideIndex = (slideIndex + 1) % slides.length;

    slides[slideIndex].classList.add("active");

    currentSlide.textContent = String(slideIndex + 1).padStart(2, "0");
}

// Ganti foto setiap 1 detik
setInterval(showNextSlide, 3000);

