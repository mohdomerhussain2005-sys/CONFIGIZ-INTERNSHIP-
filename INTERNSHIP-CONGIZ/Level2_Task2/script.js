const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

function setMenu(open) {

    navLinks.classList.toggle("show", open);

    menuBtn.classList.toggle("open", open);

    menuBtn.setAttribute("aria-expanded", open);

    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuBtn.addEventListener("click", function () {

    setMenu(!navLinks.classList.contains("show"));

});

// Close the menu after choosing a link
navLinks.addEventListener("click", function (event) {

    if (event.target.closest("a")) {
        setMenu(false);
    }
});

// Close the menu with the Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        setMenu(false);
    }
});

// Reset the menu when the screen gets wide again
window.matchMedia("(min-width: 769px)").addEventListener("change", function (mq) {

    if (mq.matches) {
        setMenu(false);
    }
});
