// custom loops , in which we can  manage the behaviour of the loop 

const num = {
    start:1,
    end:10,
    [Symbol.iterator](){
        let current = this.start;
        let last = this.end;

        return { 
            next(){
                if (current <= last){
                    return {
                        value : current++,
                        done : false 
                    };
                }else {
                    return{
                        done : true
                    };
                }
            }
        };
    }
};
for (let n of num){
    console.log(n);
}