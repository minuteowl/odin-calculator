//global variables
let result = null;
let a = {display: "", input: null};
let b = {display: "", input: null};
let op = {display: "", input: null};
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



function solveProblem(){
    a.input = +a.display;
    b.input = +b.display;

    operate(a.input,b.input,op.input);
    clearValues();
}

function clearValues(){
    a.display = "";
    b.display = "";
    op.display = "";
    aSelected = "true";
}

// EVENT LISTENERS

document.addEventListener("click", e => {
    let target = e.target;
    switch(true){
    case target.matches(".digit"):
        // Digits only involve typing phase
        let digit = target.id.slice(1);
        aSelected ? (a.display += digit) : (b.display += digit);
        updateNumDisplay();
    
        break;


    case target.matches(".operator"):
        /*
         Operators involves typing phase, with possibility of solving phase
         1. as soon as an operator is hit, it unselects a as the digit entry
         2. Solving phase is triggered if the operator is pressed when there's
         already an operator Value saved, along with an a and b. If missing either
         a or b, user will be alerted to enter another number.
         3. regardless of whether or not a solve happens first (which will then
         clear the operator), entering an operator at a VALID time will add it
         to the operator display value
         */
        if(op.display){
            //evaluate if a solve is possible
            if(a.display && b.display){
                solveProblem();
                a.display = result;
                updateNumDisplay();

            } else {
                alert("must enter another number");
                break;
            }
        }
        aSelected = false;
        op.display = target.textContent;
        op.input = target.id;
        updateNumDisplay();

        break;


    case target.matches("#equals"):
        if(a.display && b.display && op.display){
            solveProblem();
            a.display = result;
        }else{
            alert("invalid operation!")
        }
        updateNumDisplay();

        break;
        
    default:
        break;
    }


})

// EVENT FUNCTIONS

// helper function
/*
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
*/

// DOM manipulation
let currentDisplay = document.querySelector("#current");
//let previousDisplay = document.querySelector("#previous");

function updateNumDisplay(){
    currentDisplay.textContent = `${a.display} ${op.display} ${b.display}`;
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
