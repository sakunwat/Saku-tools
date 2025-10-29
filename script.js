const display = document.getElementById('display');

function appendNumber(number) {
    display.value += number;
}

function cleardisplay() {
    display.value = '';
}

function appendOperator(Operator) {
    const lastChar = display.value.slice(-1);
    if ("+*/-".includes(lastChar))return;
    display.value += Operator;
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculatorresult() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = 'Error';
    }
}