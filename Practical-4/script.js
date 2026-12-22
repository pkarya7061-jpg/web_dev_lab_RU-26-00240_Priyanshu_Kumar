// Practical 4 - Unit 4: JavaScript Fundamentals
// Interactive Simple Calculator using separate functions, conditionals, addEventListener(), and DOM methods.

const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("resultBox");
const expressionText = document.getElementById("expressionText");
const resultDisplay = document.getElementById("resultDisplay");

const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");
const clearBtn = document.getElementById("clearBtn");

// Separate calculation functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return null; // Prevent division by zero
    }
    return a / b;
}

// Helper function to validate inputs and return parsed numbers
function getInputValues() {
    const raw1 = num1Input.value.trim();
    const raw2 = num2Input.value.trim();

    if (raw1 === "" || raw2 === "") {
        showError("Please enter both numbers.");
        return null;
    }

    const a = Number(raw1);
    const b = Number(raw2);

    if (Number.isNaN(a) || Number.isNaN(b)) {
        showError("Invalid numeric input.");
        return null;
    }

    return { a, b };
}

// DOM helper to show normal result
function showResult(expression, value) {
    resultBox.classList.remove("error");
    expressionText.textContent = expression;
    resultDisplay.textContent = Number.isInteger(value)
        ? value.toString()
        : Number(value.toFixed(6)).toString();
}

// DOM helper to show error message
function showError(message) {
    resultBox.classList.add("error");
    expressionText.textContent = "Calculation Error";
    resultDisplay.textContent = message;
}

// Event listeners using addEventListener()
addBtn.addEventListener("click", function () {
    const values = getInputValues();
    if (!values) return;
    const answer = add(values.a, values.b);
    showResult(`${values.a} + ${values.b} =`, answer);
});

subBtn.addEventListener("click", function () {
    const values = getInputValues();
    if (!values) return;
    const answer = subtract(values.a, values.b);
    showResult(`${values.a} − ${values.b} =`, answer);
});

mulBtn.addEventListener("click", function () {
    const values = getInputValues();
    if (!values) return;
    const answer = multiply(values.a, values.b);
    showResult(`${values.a} × ${values.b} =`, answer);
});

divBtn.addEventListener("click", function () {
    const values = getInputValues();
    if (!values) return;

    if (values.b === 0) {
        showError("Cannot divide by zero!");
        return;
    }

    const answer = divide(values.a, values.b);
    showResult(`${values.a} ÷ ${values.b} =`, answer);
});

clearBtn.addEventListener("click", function () {
    num1Input.value = "";
    num2Input.value = "";
    resultBox.classList.remove("error");
    expressionText.textContent = "—";
    resultDisplay.textContent = "0";
    num1Input.focus();
});
