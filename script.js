//addition function
function add(a,b){
    return a + b;
}

//subtraction function
function subtract(a,b){
    return a - b;
}

//multiplication function
function multiply(a,b){
    return a * b;
}

//division function
function divide(a,b){
    if b == 0{
        return "Cannot divide by zero!";
    }
    else{
        return a/b;
    }
}

//display nums
let numA;
let numB;
let operater;

function operate(a, b, operator){
    switch (operator) {
        case "+":
            add(a,b);
            break;

        case "-":
            subtract(a,b);
            break;

        case "*":
            multiply(a,b);
            break;

        case "/":
            divide(a,b);
            break;

        default:
            break;
    }

}