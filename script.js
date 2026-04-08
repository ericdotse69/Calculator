// ==========================================
// 1. BASIC MATH FUNCTIONS
// ==========================================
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
    // The Odin Project requires a snarky message for dividing by 0!
    if (b === 0) {
        return "Nice try!"; 
    }
    return a / b;
}


// ==========================================
// 2. THE OPERATE FUNCTION
// ==========================================
function operate(operator, a, b) {
    a = Number(a);
    b = Number(b);
    
    switch (operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            return null;
    }
}


// ==========================================
// 3. STATE VARIABLES (The Calculator's Memory)
// ==========================================
let firstNumber = '';
let operator = '';
let secondNumber = '';
let displayValue = '0';
let shouldResetScreen = false; 


// ==========================================
// 4. DOM ELEMENTS (Grabbing the HTML)
// ==========================================
const display = document.getElementById('display');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.getElementById('equals');
const clearButton = document.getElementById('clear');


// ==========================================
// 5. UPDATE DISPLAY FUNCTION
// ==========================================
function updateDisplay() {
    display.textContent = displayValue;
}


// ==========================================
// 6. EVENT LISTENERS
// ==========================================

// Number Buttons
numberButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
        // Stop the decimal button from working just yet (if you have one setup)
        if (e.target.textContent === '.') return; 

        const number = e.target.textContent;
        
        // If screen shows 0 or we just hit an operator, start a fresh number
        if (displayValue === '0' || shouldResetScreen) {
            displayValue = number;
            shouldResetScreen = false;
        } else {
            // Otherwise, append the number to the end
            displayValue += number;
        }
        
        updateDisplay();
    });
});

// Operator Buttons (+, -, *, /)
operatorButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
        // Chaining Logic: If we already have an operator, evaluate the current pair first
        if (operator !== '' && shouldResetScreen === false) {
            secondNumber = displayValue;
            displayValue = operate(operator, firstNumber, secondNumber).toString();
            updateDisplay();
        }

        // Save the first number and the operator for the next calculation
        firstNumber = displayValue;
        operator = e.target.textContent;
        shouldResetScreen = true; // Tell the screen to wipe on the next number click
    });
});

// Equals Button (=)
equalsButton.addEventListener('click', () => {
    // If no operator is selected, do nothing
    if (operator === '' || shouldResetScreen) return;

    // Run the final calculation
    secondNumber = displayValue;
    displayValue = operate(operator, firstNumber, secondNumber).toString();
    updateDisplay();
    
    // Clear the operator so we can start fresh or chain off the final result
    operator = '';
    shouldResetScreen = true;
});

// Clear Button (AC)
clearButton.addEventListener('click', () => {
    firstNumber = '';
    operator = '';
    secondNumber = '';
    displayValue = '0';
    shouldResetScreen = false;
    updateDisplay();
});