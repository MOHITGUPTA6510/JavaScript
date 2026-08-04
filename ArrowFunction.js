const inventory = [
    { name: "Health Potion", quantity: 3, price: 15 },
    { name: "Rusty Sword", quantity: 1, price: 5 },
    { name: "Mana Potion", quantity: 5, price: 20 },
    { name: "Elixir", quantity: 0, price: 100 }
];

const filterStock = inventory
    .filter(items => items.quantity > 0 )
    .map(items => ({name: items.name , totalValue : items.quantity*items.price}));
console.log(filterStock);