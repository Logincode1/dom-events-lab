//-------------------------------- Constants --------------------------------//
const calc = document.querySelector('#calculator');
const display = document.querySelector('.display');
display.innerText = '0'
//-------------------------------- Variables --------------------------------//
let curVal = '';
let prevVal = '';
let operator = '';
let total = '';
//----------------------------- Event Listeners -----------------------------//

calc.addEventListener('click', (e) => {
    if (e.target.classList.contains('number')) {
        const number = e.target.innerText;
        curVal += number;
        display.innerText = curVal;
    }
    if (e.target.classList.contains('operator')) {
        if (e.target.innerText === 'C') {
            curVal = '';
            prevVal = '';
            operator = '';
            total = '';
            display.innerText = 0
        } else {
            operator = e.target.innerText;
            prevVal = curVal;
            display.innerText = operator
            curVal = '';
        }
    }
    if (e.target.classList.contains('equals')) {
        if (operator === '+') {
            total = addN(prevVal, curVal)
            display.innerText = total;
        }
        else if (operator === '-') {
            total = subN(prevVal, curVal)
            display.innerText = total;
        }
        else if (operator === '*') {
            total = multN(prevVal, curVal)
            display.innerText = total;
        }
        else if (operator === '/') {
            total = divN(prevVal, curVal)
            display.innerText = total;
        }
    }
}
);
//-------------------------------- Functions --------------------------------//
function addN(a, b) {
    return Number(a) + Number(b);
}
function subN(a, b) {
    return Number(a) - Number(b);
}
function multN(a, b) {
    return Number(a) * Number(b);
}
function divN(a, b) {
    return Number(a) / Number(b);
}