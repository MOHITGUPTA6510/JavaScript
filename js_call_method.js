const person = {
    name:"Mohit",
    greet : function(city){
        console.log('hello ' + this.name + " from " + city);
    }
};
person.greet("Delhi");
const greet = person.greet;
greet.call(person,"lucknow");