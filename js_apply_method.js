function sum(a,b){
    console.log(a+b);
}

sum.call(null,2,3);

sum.apply(null,[2,3]);

const newsum = sum.bind(null,2,3);
newsum();