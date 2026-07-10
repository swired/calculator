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