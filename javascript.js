let a, b, operator

function add (a,b){
    return a + b;
}

function sub (a,b){
    return a - b;
}

function mul (a,b){
    return a * b;
}

function div (a,b){
    return a / b;
}

function operate(operator,a,b){
    switch (operator) {
    case "add":
        return add(a,b);
    
    case "sub":
        return sub(a,b);
    
    case "mul":
        return mul(a,b);

    case "div":
        return div(a,b);

    default:
        return undefined;
}
}

const nums = document.querySelectorAll(".num")
nums.forEach(num => {
    num.addEventListener("click",() =>{ 
        // update 'a' with number input and show onscreen
        a = num.textContent; 
        const display = document.querySelector(".display");
        display.textContent = a;    
    })
})

const operator = document.querySelectorAll(".op")
operator.forEach(op => {
    op.addEventListener("click", () =>{
        if (b === null){
            b = a
            operator = op.textContent
        }
        
        else{
            b = operate(b,a)
            operator = op.textContent
        }
    })
})
