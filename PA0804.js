//calculate a banking fee for each transaction

var feeAmount = 0.02;
var latestTrans = 4000;
var totalFee = feeAmount * latestTrans;
function calculatefee(){
    if (latestTrans > 5000){
        console.log(`the fee for the transaction is : R 10 .00`);
    }else if (latestTrans >= 5000){
        console.log(`the fee for the transaction is : R0.00 `)
    }
}

calculatefee(4000);