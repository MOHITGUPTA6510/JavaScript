function cPrime(){
    const n = parseInt(document.getElementById('input').value);
    const res = document.getElementById("result");

    if(n <=1){
        res.textContent = "Please enter a positive integer greater then one.";
        res.style.color = "red";
        return;
    }
    let isPrime = true;
    for(let i =2; i <=Math.sqrt(n); i++){
        if(n % i === 0){
            isPrime = false;
            break;
        }
    }
    if(isPrime){
        res.textContent = n + " is a prime number.";
        res.style.color = "green";
    } else{
        res.textContent = n + " is not a prime number.";
        res.style.color = "red";
    }
    
}