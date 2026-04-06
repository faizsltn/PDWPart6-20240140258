let currentSlide = 0;

function moveSlide(step) {
    const slider = document.getElementById("mainSlider");
    const slides = document.querySelectorAll(".slider img");
    const totalSlides = slides.length;

    currentSlide += step;

    // Logika agar slider berputar (loop)
    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }

    const offset = -currentSlide * 100;
    slider.style.transform = `translateX(${offset}%)`;
}

// Interaksi Alert
document.getElementById("video-title").addEventListener("click", function() {
    alert("Menampilkan Video: Garuda Calling!");
});

document.getElementById("audio-title").addEventListener("click", function() {
    alert("Memutar Lagu: Indonesia Raya 🇮🇩");
});

document.getElementById("image-title").addEventListener("click", function() {
    alert("Gunakan panah kiri/kanan untuk melihat Galeri Skuad!");
});