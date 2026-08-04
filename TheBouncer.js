function canVote(age){
    if(age < 18){
        return "Not Eligible";
    }
    else{
        return "Eligible";
    }
}
let result  = canVote(30);
console.log(result);