//genrator function this function is different from the others because it didn't run whole code at once it runs the code step by step

function* greet(){
    yield "Hello";
    yield "Mohit";
    yield "gupta";

}

const g =greet();
console.log(g.next().value);
console.log(g.next().value);
console.log(g.next().value);