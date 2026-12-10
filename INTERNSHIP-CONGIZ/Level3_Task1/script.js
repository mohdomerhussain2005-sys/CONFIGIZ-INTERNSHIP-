const images = [

    "https://picsum.photos/id/1015/1200/600",

    "https://picsum.photos/id/1016/1200/600",

    "https://picsum.photos/id/1018/1200/600"

];

const captions = [
    "Fjord between rocky cliffs under a blue sky",
    "Orange rock outcrop glowing at sunset",
    "Green hills and cliffs with a winding road"
];

const DELAY = 3000;

let index = 0;

let paused = false;

let timer;

const slide = document.getElementById("slide");
const dotsBox = document.getElementById("dots");
const counter = document.getElementById("counter");
const pauseBtn = document.getElementById("pauseBtn");
const progressBar = document.getElementById("progressBar");

// Load every slide in advance so changing images does not flicker
images.forEach(function (src) {
    new Image().src = src;
});

// One dot per image
images.forEach(function (src, i) {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("aria-label", "Show image " + (i + 1));
    dot.addEventListener("click", function () {
        showSlide(i);
    });
    dotsBox.appendChild(dot);
});

function showSlide(newIndex) {

    index = (newIndex + images.length) % images.length;

    slide.classList.add("fading");

    setTimeout(function () {
        slide.src = images[index];
        slide.alt = captions[index];
        slide.classList.remove("fading");
    }, 250);

    document.querySelectorAll(".dot").forEach(function (dot, i) {
        dot.classList.toggle("active", i === index);
        dot.setAttribute("aria-current", i === index);
    });

    counter.textContent = (index + 1) + " / " + images.length;

    restartTimer();
}

function changeSlide() {

    showSlide(index + 1);
}

function restartTimer() {

    clearInterval(timer);

    // Restart the progress bar animation
    progressBar.classList.remove("run");
    void progressBar.offsetWidth;

    if (!paused) {
        progressBar.classList.add("run");
        timer = setInterval(changeSlide, DELAY);
    }
}

document.getElementById("prevBtn").addEventListener("click", function () {
    showSlide(index - 1);
});

document.getElementById("nextBtn").addEventListener("click", function () {
    showSlide(index + 1);
});

pauseBtn.addEventListener("click", function () {
    paused = !paused;
    pauseBtn.textContent = paused ? "Play" : "Pause";
    pauseBtn.setAttribute("aria-pressed", paused);
    restartTimer();
});

// Arrow keys move the slideshow
document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") showSlide(index - 1);
    if (event.key === "ArrowRight") showSlide(index + 1);
});

// Clicking a gallery photo shows it in the slideshow
document.querySelectorAll(".thumb").forEach(function (thumb) {
    thumb.addEventListener("click", function () {
        showSlide(Number(thumb.dataset.slide));
        document.getElementById("slideshow").scrollIntoView({ behavior: "smooth", block: "start" });
    });
});

showSlide(0);
