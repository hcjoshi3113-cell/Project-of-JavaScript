let amount = 3500;
let discount = 0;

if (amount >= 5000){
    discount = 20;
}
else if (amount >= 3000){
    discount = 10;
}

let finalPrice = amount - (amount * discount / 100);
console.log("Final Price:", finalPrice);