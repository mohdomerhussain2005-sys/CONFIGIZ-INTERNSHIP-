// Button Color Change

const button = document.getElementById("colorBtn");

button.addEventListener("click", function () {

    button.style.backgroundColor = "blue";

    button.style.color = "white";
});



// Greeting Alert

const hour = new Date().getHours();

if (hour < 12) {

    alert("Good Morning!");

}
else if (hour < 18) {

    alert("Good Afternoon!");

}
else {

    alert("Good Evening!");
}



// BODMAS Calculator

function calculate() {

    let expression =
        document.getElementById("expression").value;

    let result = eval(expression);

    document.getElementById("result").innerText =
        "Result: " + result;
}