// Global variables
let isRadianMode = false;
let memory = 0;
const display = document.getElementById('display');
const history = document.getElementById('history');

// Initialize calculator
document.addEventListener('DOMContentLoaded', () => {
    clearDisplay();
});

function appendToDisplay(value) {
    if (display.value === 'Error') {
        display.value = '';
    }

    switch(value) {
        case '*':
            display.value += '*';
            break;
        case '/':
            display.value += '/';
            break;
        case '-':
            display.value += '-';
            break;
        case '+':
            display.value += '+';
            break;
        case 'sqrt(':
            display.value += 'sqrt(';
            break;
        case 'π':
            display.value += Math.PI;
            break;
        case 'e':
            display.value += Math.E;
            break;
        case 'log(':
            display.value += 'log(';
            break;
        case 'Math.abs(':
            display.value += 'abs(';
            break;
        default:
            display.value += value;
    }
}

function appendTrig(type) {
    if (display.value === 'Error') {
        display.value = '';
    }

    const currentValue = parseFloat(display.value);
    if (!isNaN(currentValue) && ['asin', 'acos', 'atan'].includes(type)) {
        let result;
        try {
            switch(type) {
                case 'asin':
                    if (currentValue < -1 || currentValue > 1) throw new Error('Invalid input');
                    result = Math.asin(currentValue);
                    break;
                case 'acos':
                    if (currentValue < -1 || currentValue > 1) throw new Error('Invalid input');
                    result = Math.acos(currentValue);
                    break;
                case 'atan':
                    result = Math.atan(currentValue);
                    break;
            }
            
            if (!isRadianMode) {
                result = (result * 180) / Math.PI;
            }
            
            // New result formatting to properly handle trailing zeros
            if (result % 1 === 0) {
                // For integer results, display full number
                display.value = result.toFixed(0);
            } else {
                // For decimal results, keep necessary decimal places
                display.value = result.toFixed(8).replace(/\.?0+$/, '');
            }
        } catch (error) {
            display.value = 'Error';
        }
    } else {
        display.value += type + '(';
    }
}

function clearDisplay() {
    display.value = '';
    history.textContent = '';
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function toggleAngleMode() {
    isRadianMode = !isRadianMode;
    const angleModeBtn = document.getElementById('angleMode');
    angleModeBtn.textContent = isRadianMode ? 'RAD' : 'DEG';
}

function calculateResult() {
    try {
        let expression = display.value;
        history.textContent = expression;

        // Add missing closing brackets
        let openBrackets = 0;
        for (let char of expression) {
            if (char === '(') openBrackets++;
            if (char === ')') openBrackets--;
        }
        expression += ')'.repeat(Math.max(0, openBrackets));

        // Handle inverse trig functions first
        expression = expression
            .replace(/asin\((.*?)\)/g, (match, p1) => {
                const val = eval(p1); // Evaluate the inner expression
                if (val < -1 || val > 1) throw new Error('Invalid input for asin');
                const result = Math.asin(val);
                return isRadianMode ? result : (result * 180 / Math.PI);
            })
            .replace(/acos\((.*?)\)/g, (match, p1) => {
                const val = eval(p1);
                if (val < -1 || val > 1) throw new Error('Invalid input for acos');
                const result = Math.acos(val);
                return isRadianMode ? result : (result * 180 / Math.PI);
            })
            .replace(/atan\((.*?)\)/g, (match, p1) => {
                const val = eval(p1);
                const result = Math.atan(val);
                return isRadianMode ? result : (result * 180 / Math.PI);
            });

        // Handle regular trig functions
        expression = expression
            .replace(/sin\(/g, `Math.sin(${isRadianMode ? '' : '(Math.PI/180)*'}`)
            .replace(/cos\(/g, `Math.cos(${isRadianMode ? '' : '(Math.PI/180)*'}`)
            .replace(/tan\(/g, `Math.tan(${isRadianMode ? '' : '(Math.PI/180)*'}`);

        // Handle other functions and operators
        expression = expression
            .replace(/log\(/g, 'Math.log10(')
            .replace(/sqrt\(/g, 'Math.sqrt(')
            .replace(/abs\(/g, 'Math.abs(')
            .replace(/π/g, 'Math.PI')
            .replace(/e/g, 'Math.E')
            .replace(/\^/g, '**')
            .replace(/×/g, '*')
            .replace(/÷/g, '/');

        let result = eval(expression);

        if (!isFinite(result)) {
            display.value = 'Error';
            return;
        }

        // New result formatting to properly handle trailing zeros
        if (result % 1 === 0) {
            // For integer results, display full number
            display.value = result.toFixed(0);
        } else {
            // For decimal results, keep necessary decimal places
            display.value = result.toFixed(8).replace(/\.?0+$/, '');
        }
    } catch (error) {
        display.value = 'Error';
    }
}

function calculate(type) {
    if (type === 'factorial') {
        try {
            const num = parseInt(display.value);
            if (num < 0 || !Number.isInteger(num)) {
                display.value = 'Error';
                return;
            }
            let result = 1;
            for (let i = 2; i <= num; i++) {
                result *= i;
            }
            display.value = result;
        } catch (error) {
            display.value = 'Error';
        }
    }
}

function appendPower() {
    if (display.value !== '' && display.value !== 'Error') {
        display.value += '^';
    }
}

function toggleSign() {
    if (display.value !== '' && display.value !== 'Error') {
        if (display.value.startsWith('-')) {
            display.value = display.value.slice(1);
        } else {
            display.value = '-' + display.value;
        }
    }
}

// Memory functions
function memoryStore() {
    const value = parseFloat(display.value);
    if (!isNaN(value)) {
        memory = value;
    }
}

function memoryRecall() {
    if (memory !== null) {
        display.value = memory.toString();
    }
}

function memoryClear() {
    memory = 0;
}

function memoryAdd() {
    const value = parseFloat(display.value);
    if (!isNaN(value)) {
        memory += value;
    }
}

// Keyboard support
document.addEventListener('keydown', (event) => {
    if (event.key >= '0' && event.key <= '9' || event.key === '.') {
        appendToDisplay(event.key);
    } else if (['+', '-', '*', '/', '(', ')'].includes(event.key)) {
        appendToDisplay(event.key);
    } else if (event.key === 'Enter') {
        calculateResult();
    } else if (event.key === 'Escape') {
        clearDisplay();
    } else if (event.key === 'Backspace') {
        backspace();
    }
});

// Mode switching
function switchMode(mode) {
    const calculator = document.querySelector('.calculator');
    const matrixCalculator = document.querySelector('.matrix-calculator');
    const buttons = document.querySelectorAll('.mode-btn');

    if (mode === 'matrix') {
        calculator.style.display = 'none';
        matrixCalculator.style.display = 'block';
    } else {
        calculator.style.display = 'flex';
        matrixCalculator.style.display = 'none';
    }

    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Matrix Calculator Functions
function createMatrixInputs(matrixId, rows, cols) {
    const container = document.getElementById(`${matrixId}-inputs`);
    container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    container.innerHTML = '';

    for (let i = 0; i < rows * cols; i++) {
        const input = document.createElement('input');
        input.type = 'number';
        input.className = 'matrix-cell';
        input.value = '0';
        container.appendChild(input);
    }
}

function getMatrixValues(matrixId, rows, cols) {
    const inputs = document.querySelectorAll(`#${matrixId}-inputs input`);
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        matrix[i] = [];
        for (let j = 0; j < cols; j++) {
            matrix[i][j] = parseFloat(inputs[i * cols + j].value) || 0;
        }
    }
    return matrix;
}

function calculateMatrix() {
    const m1Rows = parseInt(document.getElementById('matrix1-rows').value);
    const m1Cols = parseInt(document.getElementById('matrix1-cols').value);
    const m2Rows = parseInt(document.getElementById('matrix2-rows').value);
    const m2Cols = parseInt(document.getElementById('matrix2-cols').value);
    const operation = document.getElementById('matrix-operation').value;

    // Validate matrix dimensions
    if (operation === 'multiply' && m1Cols !== m2Rows) {
        alert('Invalid matrix dimensions for multiplication');
        return;
    }
    if ((operation === 'add' || operation === 'subtract') && 
        (m1Rows !== m2Rows || m1Cols !== m2Cols)) {
        alert('Matrices must have same dimensions for addition/subtraction');
        return;
    }

    const matrix1 = getMatrixValues('matrix1', m1Rows, m1Cols);
    const matrix2 = getMatrixValues('matrix2', m2Rows, m2Cols);

    let result;
    switch(operation) {
        case 'multiply':
            result = multiplyMatrices(matrix1, matrix2);
            break;
        case 'add':
            result = addMatrices(matrix1, matrix2);
            break;
        case 'subtract':
            result = subtractMatrices(matrix1, matrix2);
            break;
    }

    displayMatrixResult(result);
}

function multiplyMatrices(m1, m2) {
    const result = [];
    for (let i = 0; i < m1.length; i++) {
        result[i] = [];
        for (let j = 0; j < m2[0].length; j++) {
            result[i][j] = 0;
            for (let k = 0; k < m2.length; k++) {
                result[i][j] += m1[i][k] * m2[k][j];
            }
        }
    }
    return result;
}

function addMatrices(m1, m2) {
    return m1.map((row, i) => row.map((val, j) => val + m2[i][j]));
}

function subtractMatrices(m1, m2) {
    return m1.map((row, i) => row.map((val, j) => val - m2[i][j]));
}

function displayMatrixResult(matrix) {
    const container = document.getElementById('matrix-result');
    container.style.gridTemplateColumns = `repeat(${matrix[0].length}, 1fr)`;
    container.innerHTML = '';

    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[0].length; j++) {
            const cell = document.createElement('div');
            cell.className = 'matrix-cell';
            cell.textContent = matrix[i][j].toFixed(2);
            container.appendChild(cell);
        }
    }
}

// Event listeners for matrix size inputs
document.getElementById('matrix1-rows').addEventListener('input', function() {
    createMatrixInputs('matrix1', this.value, document.getElementById('matrix1-cols').value);
});

document.getElementById('matrix1-cols').addEventListener('input', function() {
    createMatrixInputs('matrix1', document.getElementById('matrix1-rows').value, this.value);
});

document.getElementById('matrix2-rows').addEventListener('input', function() {
    createMatrixInputs('matrix2', this.value, document.getElementById('matrix2-cols').value);
});

document.getElementById('matrix2-cols').addEventListener('input', function() {
    createMatrixInputs('matrix2', document.getElementById('matrix2-rows').value, this.value);
});

// Function to convert result to degrees
function calculateDegrees() {
    const value = parseFloat(display.value);
    if (!isNaN(value)) {
        display.value = (value * 180 / Math.PI).toFixed(8);
    }
} 