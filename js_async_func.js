// asynchromous function is a function in which the funtion take the return  value as promise and wait until other code is executed then it execute at last 

async function fetchdata(){
    return "data is ferched !!second";
}
fetchdata().then(console.log);

function data(){
    return "Mohit";
}
console.log(data())

async function fetchdat(){
    return "data is ferched !!";
}
fetchdat().then(console.log);