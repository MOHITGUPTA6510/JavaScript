//recursive function it is a function that call itself until a condition is met
function factorial(n){
    if (n===0) return 1;
    return n*factorial(n-1);
} 
console.log(factorial(5))