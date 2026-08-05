"use strict";
;
;
function calculateFinalPrice(product) {
    if (product.discountPrice !== undefined) {
        return product.discountPrice;
    }
    else {
        return product.price;
    }
}
const electronics = { id: 1, name: "Electronics" };
// Product WITH a discount
const laptop = {
    id: 101,
    title: "MacBook Pro",
    price: 1999,
    discountPrice: 1799,
    category: electronics
};
// Product WITHOUT a discount
const mouse = {
    id: 102,
    title: "Wireless Mouse",
    price: 29,
    category: electronics
};
console.log(calculateFinalPrice(laptop));
