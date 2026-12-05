
const products = [
  { id: 1, name: "Keyboard", price: 5000, quantity: 2 },
  { id: 2, name: "Mouse", price: 2500, quantity: 1 },
  { id: 3, name: "Monitor", price: 35000, quantity: 1 }
];

const discountPercent = 10;
const taxPercent = 17;

// Calculate subtotal
const subtotal = products.reduce((total, product) => {
  return total + product.price * product.quantity;
}, 0);

// Calculate discount
const discount = subtotal * discountPercent / 100;

// Calculate tax on discounted amount
const taxableAmount = subtotal - discount;
const tax = taxableAmount * taxPercent / 100;

// Final amount
const total = taxableAmount + tax;

// Generate order ID
const orderId = Math.floor(Math.random() * 90000) + 10000;

// Order date
const orderDate = new Date();

// Display invoice
console.log("========== ORDER INVOICE ==========");
console.log(`Order ID: ${orderId}`);
console.log(
  `Date: ${orderDate.toLocaleDateString("en-PK")}`
);

console.log("\n---------- PRODUCTS ----------");

products.forEach((product) => {
  const itemTotal = product.price * product.quantity;

  console.log(`
${product.name}
Price: Rs. ${product.price.toLocaleString("en-PK")}
Quantity: ${product.quantity}
Total: Rs. ${itemTotal.toLocaleString("en-PK")}
  `);
});

console.log("---------- BILLING ----------");

console.log(`Subtotal: Rs. ${subtotal.toFixed(2)}`);
console.log(`Discount (${discountPercent}%): Rs. ${discount.toFixed(2)}`);
console.log(`Tax (${taxPercent}%): Rs. ${tax.toFixed(2)}`);
console.log(`Final Amount: Rs. ${total.toFixed(2)}`);

console.log("========== THANK YOU ==========");
