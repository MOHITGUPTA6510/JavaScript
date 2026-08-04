function convertTemprature(degree , unit){
    if(unit === "C"){
        let temprature = degree*1.8+32;
        return(`the converted temprature is ${temprature} F`)
    }
    else if(unit === "F"){
        let temprature = (degree-32)/1.8;
        return (`the converted temprature is  ${temprature} C`)
    }
    else{
        return "Invalid Input"
    }
}

let result = convertTemprature(34,"F");
console.log(result);