//global variables
let result = null;
let a = {displayValue: "", operationValue: null};
let b = {displayValue: "", operationValue: null};
let operator = {displayValue: "", operationValue: null};
let aSelected = true;

//BASIC CALCULATION FUNCTIONS

//addition function
function add(a,b){
    result = a + b;
    return result;
}

//subtraction function
function subtract(a,b){
    result = a - b;
    return result;
}

//multiplication function
function multiply(a,b){
    result = a * b;
    return result;
}

//division function
function divide(a,b){

    if(b == 0){
        result = "Cannot divide by zero!";
    }
    else{
        result =  a/b;
    }
    return result;
}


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
        
        if(operator.operationValue){
            console.log("there's already a value");
            if(a.operationValue && b.operationValue){
                operate(a.operationValue,b.operationValue,operator.operationValue);
                a.operationValue = result;
                a.displayValue = +(+a.operationValue);
                b.displayValue = "";
                b.operationValue = null;

                updateNumDisplay();

            } else {
                alert("must enter another number")
            }
        }
        operator.displayValue = target.textContent;
        operator.operationValue = target.id;
        updateNumDisplay();

        break;


    case target.matches("#equals"):
        if(a.operationValue && b.operationValue && operator.operationValue){
            operate(a.operationValue,b.operationValue,operator.operationValue);
            a.operationValue = result;
            a.displayValue = +(+a.operationValue);
            b.displayValue = "";
            b.operationValue = null;
            operator.displayValue = "";
            operator.operationValue = null;
        }else{
            alert("invalid operation!")
        }
        updateNumDisplay();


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
    console.log(a, b, operator)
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
