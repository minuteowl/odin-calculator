//global variables
let result = {display: "", output: null}
let a = {display: "", input: null, decimalUsed: false};
let b = {display: "", input: null, decimalUsed: false};
let op = {display: "", input: null};
let selectedNum = a;

function roundResult(result,decimalPlaces){
    const roundingFactor = 10 ** decimalPlaces;
    return result = Math.round((result + Number.EPSILON) * roundingFactor) / roundingFactor;
}

//BASIC CALCULATION FUNCTIONS

//addition function
function add(a,b){
    result.output = a + b;
    result.display = roundResult(result.output, 8).toString();
    return result.display;
}

//subtraction function
function subtract(a,b){
    result.output = a - b;
    result.display = roundResult(result.output, 8).toString();
    return result.display;
}

//multiplication function
function multiply(a,b){
    result.output = a * b;
    result.display = roundResult(result.output, 8).toString();
    return result.display;

}

//division function
function divide(a,b){

    if(b == 0){
        
        warningDisplay.classList.add("alert");
        warningDisplay.textContent = "Cannot divide by zero!";
        return;
    }
    else{
        result.output =  a/b;
        result.display = roundResult(result.output, 8).toString();
    }
    return result.display;
}


// HELPER FUNCTIONS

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


function solveProblem(){
    a.input = +a.display;
    b.input = +b.display;
    //op input is set right in eventListener because it acceses target's text content

    operate(a.input,b.input,op.input);
    clearValues();
}


function clearValues(){
    a.display = "";
    b.display = "";
    op.display = "";
    a.decimalUsed = false;
    b.decimalUsed = false;
    selectedNum = a;
}


function backspace(){
    /* 1. check which number we're currently on, a or b. If we're on b, then
    first check if there's anything left in b display. If there is then keep
    deleting characters off the end of b. If there are none, then we're deleting
    the operator and we need to change our selected focus to a. If there's anything
    left in a to delete, we can do so, but if there's nothing left, then alert the user
    that there's nothing left to delete.
    */
    if (b.display){
        (b.display.slice(-1) == ".") ? b.decimalUsed = false : b.decimalUsed = b.decimalUsed;
        b.display = b.display.slice(0,-1);
    } else if(op.display){
        selectedNum = a;
        op.display = ""
    }else if(a.display){
        (a.display.slice(-1) == ".") ? a.decimalUsed = false : a.decimalUsed = a.decimalUsed;
        a.display = a.display.slice(0,-1);
    }else{
        return;
    }
    return;
}




// EVENT LISTENERS
const numeric = "0123456789";
document.addEventListener("keydown", e=>{
    if(e.repeat){
        return;
    }
    let keyTarget = "";
    /*test case of setting up a custom event such that when a keyboard input is
    called, it behaves as if a user triggered the click event*/
    switch(true){

        case numeric.includes(e.key):
            keyTarget = document.querySelector('#d'+ e.key);
            break;
        case (e.key == "."):
            keyTarget = document.querySelector('#decimal');
            break;
        case (e.key == "+"):
            keyTarget = document.querySelector('#add');
            break;   

        case (e.key == "-"):
            keyTarget = document.querySelector('#subtract');
            break;     

        case (e.key == "*") || (e.key == "x"):
            keyTarget = document.querySelector('#multiply');
            break;        

        case (e.key == "/"):
            keyTarget = document.querySelector('#divide');
            break;       

        case (e.key == "Enter") || (e.key == "="):
            keyTarget = document.querySelector('#equals');
            break;  

        case (e.key == "Backspace"):
            keyTarget = document.querySelector('#backspace');
            break;  

        case (e.key == "Delete") || (e.key.toUpperCase() == "C") || (e.key == "Escape"):
            keyTarget = document.querySelector('#clear');
            break;  

 

        default:
            return;

    }
    console.log(e)
    keyTarget.dispatchEvent(simulateClick);
})

const simulateClick = new MouseEvent("click", {
    bubbles: true,
    cancelable: true,
});

document.addEventListener("click", e => {
    const target = e.target;
    switch(true){
    case target.matches(".digit"):
// Digits only involve typing phase
        if(selectedNum.display.length <= 16){
            let entry = "";
            if(target.id == "decimal"){
            /*check if decimal has been hit before--making sure to reset value when
            selectedNum's state changes*/
                if(!selectedNum.decimalUsed){
                    entry = "."
                    selectedNum.decimalUsed = true;
                }else{
                    warningDisplay.classList.add("alert");
                    warningDisplay.textContent = "Decimal used already";
                    break;
                }
            }else{ 
                entry = target.id.slice(1);

                warningDisplay.classList.remove("alert");
                warningDisplay.textContent = "";
            }
            selectedNum.display += entry;
        }
        updateNumDisplay();    
        break;

/*
Operators involves typing phase, with possibility of solving phase
1. as soon as an operator is hit, it unselects 'a' as the digit entry
2. Solving phase is triggered if the operator is pressed when there's
already an operator Value saved, along with an 'a' and 'b' value. If missing
either value, user will be alerted to enter another number and event will break
3. regardless of whether or not a solve happens first (which will then
clear the operator), entering an operator at a VALID time will add it
to the operator display value
4. if operator is pressed after pressing equals button, it's starting where all 
of the display values have been cleared (but the previous result is still in display.
if there is no display value for operator, check first if there's a display value
for a. If there's none, then ask for that first and break
*/
    case target.matches(".operator"):
        if(op.display){
            //evaluate if a solve is possible
            if(a.display && b.display){
                solveProblem();
                a.display = result.display;
                updateNumDisplay();

            }else {

                warningDisplay.classList.add("alert");
                warningDisplay.textContent = "Must enter a second number to perform operation";
                break;
            }
        }else{
            if(!a.display){

                warningDisplay.classList.add("alert");
                warningDisplay.textContent = "Must enter a number first to perform a new operation";
                break;
            }
        }
        selectedNum = b;
        op.display = target.textContent;
        op.input = target.id;
        updateNumDisplay();
        break;

// equals should only solve the problem when all conditions are met, and then
// clear all values when done, to make way for a fresh new problem
    case target.matches("#equals"):
        if(a.display && b.display && op.display){
            solveProblem();
            a.display = result.display;
        }else{

            warningDisplay.classList.add("alert");
            warningDisplay.textContent = "Invalid operation!";
            break;
        }
        updateNumDisplay();
        clearValues();
        break;

    case target.matches("#clear"):
        clearValues();
        updateNumDisplay();
        break;

    case target.matches("#backspace"):
        backspace();
        updateNumDisplay();


    default:
        break;
    }

})


// DOM MANIPULATION
const currentDisplay = document.querySelector("#current");
const warningDisplay = document.querySelector("#warning");

function updateNumDisplay(){
    currentDisplay.textContent = `${a.display} ${op.display} ${b.display}`;
}
