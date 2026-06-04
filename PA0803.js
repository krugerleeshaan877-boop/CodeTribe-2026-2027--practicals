let balance = 1200;

function deposit(amount) {
    balance = balance + amount;
    console.log(`deposited {amount}`);
    console.log(`new balance: {balance}`);
}

deposit(200);
