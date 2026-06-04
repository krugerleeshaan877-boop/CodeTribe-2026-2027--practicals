let num =[1,2,3,4,5,6,7,8,9,10];
let i = 0;
function evenNumbers(){
    while (i < num.length){
        if(num[i] % 2 === 0){
            console.log(num[i]);
        }
        i++;
    }
}


    for(i = 0; i<=10; i++){
        if( i == 3){
            console.log();
        }else if (i == 6){

            console.log();
        }else{

            console.log(i);
        }
        
    
var j = [1,2,3,4,5,6,7,8,9,10,111];
function bubbleSort(arr){
    let len = arr.length;

    for (let i = 0; i < len; i++){
        for (let j = 0; j < len - 1 - i; j++){
            if (arr[j] > arr[j + 1]){
                
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    
    }
    return arr;
}
console.log(bubbleSort(j))