console.log("Start");

setTimeout(()=> {
    console.log("settimeout callback");
}, 1000);

Promise.resolve().then(() => {
    console.log("promise resolve");
});

//console.log("end");