let balance = 1000;

function deposit(amount) {
    balance = balance + amount;
    console.log(`deposited {amount}`);
    console.log(`new balance: {balance}`);
}
withdraw(200);