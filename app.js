

function playGame() {

    /* Game */
    var coins = 1000;
    console.log("Your balance is: " + coins);

    var moneyForbet = prompt("Enter amount:");
    

    if (moneyForbet <= 500 && moneyForbet > 1) {
        console.log("Your bet amount is " + moneyForbet);
     
    }
    else {
        alert('limit is from 1 to 500');
        return;
    }
       var deductedMoney = coins - moneyForbet;
        console.log("Remaing balance: " + deductedMoney);

    var inputNumber = prompt("Enter number from 1 to 6");

    console.log("User number: " + inputNumber);

    var computerValue = Math.floor(Math.random() * 6);
    console.log('Computer Value: ' + computerValue);

    if (computerValue == inputNumber) {
        console.log("You won the bet");
        var winingBalance = coins + Number(moneyForbet);
        console.log("Your new balance: " + winingBalance);
    }
    else {
        console.log("Computer won the bet");
    }
}









































// second code
/* Game */
// var coins=1000;
// console.log("Your balance is: "+coins);
// // var inputNumber=prompt("Enter number from 1 to 6");
// var moneyForbet=Number(prompt("Enter amount:"));
// console.log("Your bet amount is "+moneyForbet);
// if(moneyForbet<=500 && moneyForbet>1){
//     var deductedMoney=coins-moneyForbet;
//     console.log("Remaing balance: "+deductedMoney);

// }
// else{
//    console.log(alert('limit is from 1 to 500'));
//    return;
// }
// var inputNumber=prompt("Enter number from 1 to 6");
// function playGame(inputNumber){
//     console.log("User number: "+inputNumber);
//     var computerValue=Math.floor(Math.random()*6)
//         console.log('Computer Value: '+computerValue);
//         if(computerValue==inputNumber){
//             console.log("You won the bet");
//             var winingBalance=coins+moneyForbet;
//             console.log("Your new balance: "+winingBalance);

//         }
//          else if(inputNumber<computerValue || inputNumber>computerValue){
//             console.log("Computer won the bet");
            

//         }
// }




