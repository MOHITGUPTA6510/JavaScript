const person ={
    name : "Mohit",
    greet: function(city){
        console.log("Helooew " + this.name +" from " + city);
    }
};
const greet =person.greet;
const boundGreet = greet.bind(person,"lucknow");
boundGreet();