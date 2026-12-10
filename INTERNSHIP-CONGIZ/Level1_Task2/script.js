// Button Color Change

const button = document.getElementById("colorBtn");

button.addEventListener("click", function () {

    const isOn = button.classList.toggle("is-on");

    button.setAttribute("aria-pressed", isOn);
});



// Greeting (shown on the page, and as an alert once the page has loaded)

const hour = new Date().getHours();

let greeting;

if (hour < 12) {

    greeting = "Good Morning!";

}
else if (hour < 18) {

    greeting = "Good Afternoon!";

}
else {

    greeting = "Good Evening!";
}

document.getElementById("greeting").textContent = greeting;

window.addEventListener("load", function () {

    // Small delay so the page is drawn before the alert appears
    setTimeout(function () {
        alert(greeting);
    }, 300);
});



// BODMAS Calculator
// A small parser instead of eval(), so only numbers and + - * / ( ) are accepted.
//   expression = term   { (+|-) term }
//   term       = factor { (*|/) factor }
//   factor     = (+|-) factor | number | "(" expression ")"

function tokenize(text) {

    const tokens = [];
    let i = 0;

    text = text.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");

    while (i < text.length) {

        const ch = text[i];

        if (ch === " ") {
            i++;
            continue;
        }

        if ("+-*/()".includes(ch)) {
            tokens.push(ch);
            i++;
            continue;
        }

        const number = text.slice(i).match(/^(\d+\.?\d*|\.\d+)/);

        if (number) {
            tokens.push(parseFloat(number[0]));
            i += number[0].length;
            continue;
        }

        throw new Error("Only numbers and + − × ÷ ( ) are allowed");
    }

    return tokens;
}

function evaluate(text) {

    const tokens = tokenize(text);
    let pos = 0;

    if (tokens.length === 0) {
        throw new Error("Enter an expression first");
    }

    function expression() {
        let value = term();
        while (tokens[pos] === "+" || tokens[pos] === "-") {
            const op = tokens[pos++];
            const right = term();
            value = op === "+" ? value + right : value - right;
        }
        return value;
    }

    function term() {
        let value = factor();
        while (tokens[pos] === "*" || tokens[pos] === "/") {
            const op = tokens[pos++];
            const right = factor();
            if (op === "/" && right === 0) {
                throw new Error("Cannot divide by zero");
            }
            value = op === "*" ? value * right : value / right;
        }
        return value;
    }

    function factor() {
        const token = tokens[pos++];

        if (token === "+") return factor();
        if (token === "-") return -factor();
        if (typeof token === "number") return token;

        if (token === "(") {
            const value = expression();
            if (tokens[pos++] !== ")") {
                throw new Error("Missing closing bracket");
            }
            return value;
        }

        throw new Error("The expression is incomplete");
    }

    const result = expression();

    if (pos < tokens.length) {
        throw new Error("Unexpected \"" + tokens[pos] + "\"");
    }

    // Round away floating point noise like 0.1 + 0.2 = 0.30000000000000004
    return parseFloat(result.toPrecision(12));
}

function calculate() {

    const expression = document.getElementById("expression").value;
    const resultEl = document.getElementById("result");

    try {
        const result = evaluate(expression);
        resultEl.innerText = "Result: " + result;
        resultEl.classList.remove("is-error");
    }
    catch (error) {
        resultEl.innerText = error.message;
        resultEl.classList.add("is-error");
    }
}



// Keypad and Enter key

const input = document.getElementById("expression");

document.getElementById("keypad").addEventListener("click", function (event) {

    const key = event.target.closest("button");

    if (!key) return;

    if (key.dataset.value) {
        input.value += key.dataset.value;
    }
    else if (key.dataset.action === "clear") {
        input.value = "";
        document.getElementById("result").innerText = "";
    }
    else if (key.dataset.action === "back") {
        input.value = input.value.slice(0, -1);
    }
});

input.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        calculate();
    }
});
