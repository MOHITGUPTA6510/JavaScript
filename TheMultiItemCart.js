function calculator (price1 , price2 , discount){
    let totalPrice = price2+price1;
    let finalPrice = totalPrice - discount;
    
    return finalPrice;
}

let sellPrice = calculator(1000,2000,500);
console.log(sellPrice);