//genrator function in js are those function which is can pause the execution then can resume it leter and produce multiple calues one by one

function* test(){
    console.log("Start");

    yield 1;
    
    console.log("Miiddle");

    yield 2;

    console.log("End");


}
const g = test();

console.log(g.next());
console.log(g.next());
//console.log(g.next());