interface Category {
    id : number,
    name : string
};

interface Product{
    readonly id : number,
    title : string,
    price : number ,
    discountPrice? : number,
    category : Category
};

function calculateFinalPrice(product : Product) {
    if (product.discountPrice !== undefined){
        return product.discountPrice;
    }else{
        return product.price;
    }
}

const electronics: Category = { id: 1, name: "Electronics" };

// Product WITH a discount
const laptop: Product = {
    id: 101,
    title: "MacBook Pro",
    price: 1999,
    discountPrice: 1799,
    category: electronics
};

// Product WITHOUT a discount
const mouse: Product = {
    id: 102,
    title: "Wireless Mouse",
    price: 29,
    category: electronics
};

console.log(calculateFinalPrice(laptop));
