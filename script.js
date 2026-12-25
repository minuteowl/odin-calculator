//BASIC CALCULATION FUNCTIONS
let result = null;
//addition function
function add(a,b){
    result = a + b;
    return result;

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

    if(b == 0){
        return "Cannot divide by zero!";
    }
    else{
        return a/b;
    }
}


// number objects
let a = {displayValue: "", operationValue: null};
let b = {displayValue: "", operationValue: null};
let operator = {displayValue: "", operationValue: null};
let aSelected = true;

// EVENT LISTENERS

document.addEventListener("click", e => {
    let target = e.target;
    switch(true){
    case target.matches(".digit"):
        let digit = target.id.slice(1);
        updateNumber(digit);
        updateNumDisplay();
    
        break;
    case target.matches(".operator"):
        aSelected = false;
        operator.displayValue = target.textContent;
        operator.operationValue = target.id;
        updateNumDisplay();

        break;

    case target.matches("#equals"):
        operate(a.operationValue,b.operationValue,operator.operationValue);
        currentDisplay.textContent = result.toString();

    default:
        break;
    }


})

// EVENT FUNCTIONS

// helper function
function updateNumber(input){
    //check if numA can take any more numbers
    if (aSelected == true){
        a.displayValue += input;
        a.operationValue = +a.displayValue;
    } else {
        b.displayValue += input;
        b.operationValue = +b.displayValue;
    }

}


// DOM manipulation
let currentDisplay = document.querySelector("#current");
//let previousDisplay = document.querySelector("#previous");

function updateNumDisplay(){
    currentDisplay.textContent = `${a.displayValue} ${operator.displayValue} ${b.displayValue}`;
}


// operation caller
function operate(a, b, operator){
    switch (operator) {
        case "add":
            add(a,b);
            break;

        case "subtract":
            subtract(a,b);
            break;

        case "multiply":
            multiply(a,b);
            break;

        case "divide":
            divide(a,b);
            break;

        default:
            break;
    }

}


