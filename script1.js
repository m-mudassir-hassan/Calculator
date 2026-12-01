const display = document.getElementById("input");
const digits = document.querySelectorAll(".digits");
const clear = document.getElementById("clear");
const answer = document.getElementById("Answer");
const backspace = document.getElementById("backspace");
const operators = document.querySelectorAll(".op")

let firstValue = null
let secondValue = null;
digits.forEach(digit => {
    digit.addEventListener("click", () => {
        if (display.value != 0) {
            display.value += digit.dataset.value;
        }
        else {
            display.value = digit.dataset.value;
        }
    })
});

clear.addEventListener("click", () => {
    display.value = clear.dataset.value;
})
backspace.addEventListener("click", () => {
    display.value = display.value.slice(0, -1)
})

operators.forEach(op => {
    op.addEventListener("click", () => {
        firstValue = display.value;
        display.value += op.dataset.value;
    })
});

answer.addEventListener("click", () => {
    let displayValue = display.value;
    let displayValueStr = displayValue.toString();
    let displayValueLength = displayValueStr.length;
    let firstValueStr = firstValue.toString();
    let firstValueLength = firstValueStr.length;
    secondValue = displayValueStr.slice(firstValueLength + 1, displayValueLength);
    let op = displayValueStr[firstValueLength];
    firstValue = Number(firstValue);
    secondValue = Number(secondValue);

    switch (op) {
        case '+': {
            display.value = firstValue + secondValue;
        } break;
        case '-': {
            display.value = firstValue - secondValue;
        } break;
        case 'x': {
            display.value = firstValue * secondValue;
        } break;
        case '/': {
            display.value = firstValue / secondValue;
        }
    }
});

