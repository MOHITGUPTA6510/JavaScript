// there are two types of for loops

//for of loops best for arrays
const fruite =["apple","banan","mango"];

for(const fur of fruite){
    console.log(fur);
}

// for in loop for object properties
const user = {name:"Jhon" , age:25};
for(let key in user){
    console.log(key, user[key]);
}


// for infinite  lopp
//for(;;){
    //console.log("run forever");  
//}