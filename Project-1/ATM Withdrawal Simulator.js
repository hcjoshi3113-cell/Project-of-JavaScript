let balance = 5000;
let withdraw = 1200;

if (withdraw <= balance && withdraw % 100 === 0){
  balance -= withdraw;
  console.log("Withdrawal Successful. Balance:", balance);
} 
else {
  console.log("Invalid Amount or Insufficient Balance");
}