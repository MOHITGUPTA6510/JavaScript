//constructor function this is uded to create multiple objects with the same structure
function Person(name,age){
    this.name = name;
    this.age = age;
}
const user = new Person("neha",22);
console.log(user.name,user.age);