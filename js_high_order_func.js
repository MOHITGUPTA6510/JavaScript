// higher order funtion is a function which takes another function as an aurgument or retun function as an result.
function fun(){
    console.log("Hello World !");
}
function fun2(action){
    action();
    action();
}
fun2(fun);