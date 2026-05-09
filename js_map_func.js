// map() , it apply function on every single element of an array and return new array without changing the orgiginal array
const product = [
    {name:"laptop", price : 50000},
    {name:"phone", price : 20000},
    {name:"tablet", price : 30000}
];

const updateprice = product.map(product => {
    return {
        name : product.name,
        price : product.price*1.18
    };
});

console.log(updateprice);