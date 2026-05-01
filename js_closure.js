// closure with encapsulation 
function counter(){
    let count = 0 ;
    return {
        increment : function(){
            count ++;
            console.log(count);
        },
        decrement : function(){
            count --;
            console.log(count);
        }
    };
}

const count = counter();

count.increment();
count.increment();
count.increment();
count.increment();
count.decrement();