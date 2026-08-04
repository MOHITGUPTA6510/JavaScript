let bankAccount = {
    ownerName : "Mohit",
    balance:1000,
    displayBalance : function(){
        return `Hello ${this.ownerName} ,  your balance is ${this.balance}`
    }
};

console.log(bankAccount.displayBalance());
