// Callback function it is used to call after the first funtion is executed then we use call back to run the other function

function num(name,callback){
    console.log("hello " + name );
    callback();
}
function saybye(name , callback){
    console.log(name);
    callback();
}
function last(){
    console.log("bye !")
}
num("mohit",function (){
    saybye("Mohit",last );
});