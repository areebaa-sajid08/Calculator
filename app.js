var display = document.getElementById("display");

var firstNumber = "";
var secondNumber = "";
var operator = "";

function appendNumber(num) {
    display.value += num;
}

function setOperator(op) {
    if (display.value == "") return;

    firstNumber = display.value;
    operator = op;

    display.value = firstNumber + " " + operator + " ";
}

function calculate() {
    var exp = display.value.split(" ");

    firstNumber = exp[0];
    operator = exp[1];
    secondNumber = exp[2];

    var result;

    if (operator == "+") {
        result = Number(firstNumber) + Number(secondNumber);
    }
    else if (operator == "-") {
        result = Number(firstNumber) - Number(secondNumber);
    }
    else if (operator == "*") {
        result = Number(firstNumber) * Number(secondNumber);
    }
    else if (operator == "/") {
        if (Number(secondNumber) == 0) {
            display.value = "Error";
            return;
        }
        result = Number(firstNumber) / Number(secondNumber);
    }
    else if (operator == "%") {
        result = Number(firstNumber) % Number(secondNumber);
    }

    display.value = result;
}

function clearAll() {
    display.value = "";
    firstNumber = "";
    secondNumber = "";
    operator = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}