var item1 = prompt("Price of item 1?");
var qty1 = prompt("Quantity of item 1?");
var item2 = prompt("Price of item 2?");
var qty2 = prompt("Quantity of item 2?");
var shippingCharges = 100;

var total = (item1 * qty1) + (item2 * qty2) + shippingCharges;

document.write("Price of item 1 is " + item1 + "<br>");
document.write("<br>Quantity of item 1 is " + qty1);
document.write("<br>Price of item 2 is " + item2);
document.write("<br>Quantity of item 2 is " + qty2);
document.write("<br>Shipping Charges " + shippingCharges);


document.write("<br><br>Total Cost of your order is " + total);

