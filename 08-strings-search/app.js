
const products = [
  { id: 1, name: "Apple MacBook Pro", category: "Laptop", price: 250000 },
  { id: 2, name: "Samsung Galaxy S25", category: "Mobile", price: 180000 },
  { id: 3, name: "Dell XPS Laptop", category: "Laptop", price: 220000 },
  { id: 4, name: "iPhone 17 Pro", category: "Mobile", price: 350000 },
  { id: 5, name: "Logitech Wireless Mouse", category: "Accessories", price: 5000 }
];

// Search input
const searchInput = "  LAPTOP  ";

// Clean and normalize input
const search = searchInput.trim().toLowerCase();

// Search products
const results = products.filter((product) => {
  return (
    product.name.toLowerCase().includes(search) ||
    product.category.toLowerCase().includes(search)
  );
});

// Display results
console.log(`Search: "${search}"`);
console.log(`Total results: ${results.length}`);

results.forEach((product) => {
  console.log(`
Product: ${product.name}
Category: ${product.category}
Price: Rs. ${product.price.toLocaleString("en-PK")}
  `);
});

// Format username
const fullName = "  ibrar hussain  ";

const formattedName = fullName
  .trim()
  .split(" ")
  .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
  .join(" ");

console.log(`Welcome, ${formattedName}!`);

// Basic email validation
const email = "ibrar@gmail.com".trim();

const isValidEmail =
  email.includes("@") &&
  email.includes(".") &&
  !email.includes(" ");

console.log(`Email valid: ${isValidEmail}`);
