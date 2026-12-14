
let display = document.getElementById('display');
let shouldClearDisplay = false;

function appendCharacter(char) {
    if (display.value === 'Error' || shouldClearDisplay) {
        display.value = '';
        shouldClearDisplay = false;
    }

    // Prevent multiple decimal points in a number
    if (char === '.' && display.value.includes('.')) {
        return;
    }

    // Prevent multiple operators in sequence
    if (isOperator(char) && isOperator(display.value.slice(-1))) {
        display.value = display.value.slice(0, -1) + char;
        return;
    }

    display.value += char;
}

function isOperator(char) {
    return ['+', '-', '*', '/', '%'].includes(char);
}

function clearDisplay() {
    display.value = '';
}

function deleteLastChar() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        let expression = display.value;

        // Handle percentage calculations
        if (expression.includes('%')) {
            expression = expression.replace(/%/g, '/100');
        }

        // Safely evaluate the mathematical expression
        let result = Function('"use strict";return (' + expression + ')')();

        // Check if result is valid
        if (isFinite(result)) {
            display.value = Number(result.toFixed(8)); // Limit decimal places
            shouldClearDisplay = true;
        } else {
            display.value = 'Error';
        }
    } catch (error) {
        display.value = 'Error';
    }
}

function updateHistory(expression, result) {
    const history = document.getElementById('history');
    history.textContent = expression + ' = ' + result;
}

const originalCalculateResult = calculateResult;
calculateResult = function () {
    const expression = display.value;
    originalCalculateResult();
    if (display.value !== 'Error') {
        updateHistory(expression, display.value);
    }
}
