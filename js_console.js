console.log("Mohit Gupta");
console.error("for error messages");
console.warn("used for warning");
console.info("used to show info and can be styled");
console.table([{name:"Mohit",age:20},{name:"utsav",age:26}])
console.time('timer1');
function loops(){
    for(let i=0; i<=10;i++){

    }
}
loops()
console.timeEnd('timer1');
console.assert(5>10,"the assertion is failed");
console.group('User Information');
console.log('Name: Ritik');
console.log('Age: 30');
console.groupEnd();
