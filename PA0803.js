let balance = 1200;

function withdraw(amount) {
    balance = balance + amount;
    console.log(`withdrawn {amount}`);
    console.log(`new balance: {balance}`);
}

withdraw(200);
