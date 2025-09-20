
// Arithmetic Problems
var num1 = 3;
var num2 = 5;
var sum = num1 + num2;
var subt = num1 - num2;
var mult = num1 * num2;
var div = num1 / num2;
var mod = num1 % num2;

document.write("The sum of " + num1 + " and " + num2 + " is " + sum + "<br>");
document.write("The subtraction of " + num1 + " and " + num2 + " is " + subt + "<br>");
document.write("The multiplication of " + num1 + " and " + num2 + " is " + mult + "<br>");
document.write("The division of " + num1 + " and " + num2 + " is " + div + "<br>");
document.write("The modulus of " + num1 + " and " + num2 + " is " + mod + "<br> <br>");



// Unfamiliar Operators
var value;

document.write("Value after variable declaration is " + value + "<br>");

var value = 5;
document.write("Initial value: " + value);
value++;
document.write("<br>Value after increment is " + value);

value = value + 7;

document.write("<br>Value after addition is " + value);
value--;
document.write("<br>Value after decrement is " + value);
value = value % 3;
document.write("<br>The remainder is " + value);



// Ticket Problems
var ticketCost = 600;
var qty = 5;
var totalCost = 600 * 5;
document.write("<br><br>Total cost to buy 5 movie tickets is " + totalCost + "PKR<br>");



// Temperature Converter

var celsius = 25;
var fahrenheit = 70;

var NNoC = (fahrenheit - 32) * 5/9;
var NNoF = (celsius * 9/5) + 32;

document.write(celsius + "<sup>o</sup>C is " + NNoF + "<sup>o</sup>F<br>");
document.write(fahrenheit + "<sup>o</sup>F is " + NNoC + "<sup>o</sup>C");

