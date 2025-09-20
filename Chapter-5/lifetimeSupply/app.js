var favSnack = prompt("Your Favourite Snack?");
var currentAge = prompt("Your Age?");
var maxAge = prompt("Your Maximum Age?");
var noOfSnack = prompt("Your amount of snacks per day?");


var result = (maxAge - currentAge) * noOfSnack;

document.write("Favourite Snack: " + favSnack);
document.write("<br>Current Age: " + currentAge);
document.write("<br>Estimated Maximum Age: " + maxAge);
document.write("<br>Amount of snacks per day: " + noOfSnack);
document.write("<br>You will need " + result + " " + favSnack + " to last you until the ripe old age of " + maxAge);