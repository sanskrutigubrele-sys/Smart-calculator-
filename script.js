let display = document.getElementById('display');

function appendToDisplay(input) {
    if (display.innerText === "0" || display.innerText === "Error") {
        display.innerText = input;
    } else {
        display.innerText += input;
    }
}

function clearDisplay() {
    display.innerText = "0";
}

function deleteLast() {
    display.innerText = display.innerText.slice(0, -1) || "0";
}

function calculate() {
    try {
        // Using eval carefully to process the string as math
        display.innerText = eval(display.innerText);
    } catch (error) {
        display.innerText = "Error";
    }
}
