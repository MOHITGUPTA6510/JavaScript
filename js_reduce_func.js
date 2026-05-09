//reduce() , convert a whole string into a single value accumulator(store the result) , current value , and its initial is always zero.
const cart = [
    {product : "laptop" , price : 50000 ,  qty : 1 },
    {product : "phone" , price : 20000 ,  qty : 2 },
    {product : "tablet" , price : 30000 ,  qty : 3 },
];

const totalbill = cart.reduce((total,item) => {
    return total + (item.price*item.qty);
}, 0);

console.log(totalbill);