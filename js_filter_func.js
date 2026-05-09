// filter() , it select elements from an array on the basis of a condition and return selected array without changing thye original array
const orders = [
    {id: 1 , product: "Shoes" , price: 800},
    {id: 2 , product: "watch" , price: 1500},
    {id: 3 , product: "bag" , price: 1200},
    {id: 4 , product: "t_shirt" , price: 500},
];
const exorders = orders.filter(order => order.price>1000);
console.log(exorders);