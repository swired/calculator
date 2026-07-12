let a = "", b = "", operator = ""

function add (a,b){
    return Number(a) + Number(b);
}

function sub (a,b){
    return Number(a) - Number(b);
}

function mul (a,b){
    return Number(a) * Number(b);
}

function div (a,b){
    return Number(a) / Number(b);
}

function operate(operator,a,b){
    switch (operator) {
    case "+":
        return add(a,b);
    
    case "-":
        return sub(a,b);
    
    case "x":
        return mul(a,b);

    case "/":
        return div(a,b);

    default:
        return undefined;
}
}

function display (a){
    const display = document.querySelector(".display");
    display.textContent = a;  
}

const nums = document.querySelectorAll(".num")
nums.forEach(num => {
    num.addEventListener("click",() =>{ 
        // update 'a' or 'b' variable with number input and show onscreen
        if (operator === "="){
            a = ""
            operator = ""
        }
        if (operator == ""){
            a += num.textContent 
            display(a)
        }
        else {
            b += num.textContent
            display(b) 
        }  
    })
})

const operatorButtons = document.querySelectorAll(".op")
operatorButtons.forEach(op => {
    op.addEventListener("click", () =>{

        if (a !== "" && b === ""){
            operator = op.textContent
        }
        else if (a !== "" && b !== ""){
            a = operate(operator,a,b)
            b = ""
            operator = op.textContent
            display(a)
        }
        
    })
})

const equalOperator = document.querySelector(".equal")
equalOperator.addEventListener("click",() => {
    if (a !== "" && b !== "" && operator !== ""){
        a = operate(operator,a,b)
        b = ""
        operator = "="
        display(a)
    }
})

const clearButton = document.querySelector(".clear")
clearButton.addEventListener("click", () => {
    a = ""
    b = ""
    operator = ""
    display(a);
})

