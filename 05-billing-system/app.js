const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const products = [
  { name: "Laptop", price: 100000, quantity: 1 },
  { name: "Mouse", price: 2000, quantity: 2 },
  { name: "Keyboard", price: 3000, quantity: 1 }
];

const calculateSubtotal = (items) => {
  let subtotal = 0;
  for (const item of items) {
    subtotal += item.price * item.quantity;
  }
  return subtotal;
};

const calculateDiscount = (subtotal, percentage) => (subtotal * percentage) / 100;
const calculateTax = (amount, percentage) => (amount * percentage) / 100;

function generateInvoice(items, discountPercentage) {
  const subtotal = calculateSubtotal(items);
  const discount = calculateDiscount(subtotal, discountPercentage);
  const afterDiscount = subtotal - discount;
  const tax = calculateTax(afterDiscount, 5);
  const finalTotal = afterDiscount + tax;

  console.log("\n===== CUSTOMER INVOICE =====");
  for (const item of items) {
    console.log(item.name, "x", item.quantity, "=", item.price * item.quantity);
  }
  console.log("----------------------------");
  console.log("Subtotal:", subtotal);
  console.log(`Discount (${discountPercentage}%):`, discount);
  console.log("Tax (5%):", tax);
  console.log("Final Total:", finalTotal);
}

// Terminal mein input lena
rl.question("Discount percentage enter karein: ", (answer) => {
  const discountRate = Number(answer) || 0;
  generateInvoice(products, discountRate);
  rl.close();
});
