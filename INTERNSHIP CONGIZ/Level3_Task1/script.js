const images = [

    "https://picsum.photos/id/1015/600/300",

    "https://picsum.photos/id/1016/600/300",

    "https://picsum.photos/id/1018/600/300"

];

let index = 0;

const slide = document.getElementById("slide");

function changeSlide() {

    index++;

    if (index >= images.length) {
        index = 0;
    }

    slide.src = images[index];
}

setInterval(changeSlide, 3000);