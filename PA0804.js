let balance = 400;
let fee = 100;

function deposit(amount){
    balance = balance = amount - fee;
    console.log(`withdrawing: {amount}`);
    console.log(`new balance: {balance}`);
}
deposit(200);