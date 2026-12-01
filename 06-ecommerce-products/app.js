const products = [
  {
    id: 1,
    name: "Laptop",
    price: 120000,
    category: "Electronics",
    stock: 5
  },
  {
    id: 2,
    name: "Mobile",
    price: 80000,
    category: "Electronics",
    stock: 10
  },
  {
    id: 3,
    name: "Keyboard",
    price: 5000,
    category: "Accessories",
    stock: 20
  },
  {
    id: 4,
    name: "Mouse",
    price: 2000,
    category: "Accessories",
    stock: 30
  },
  {
    id: 5,
    name: "Monitor",
    price: 45000,
    category: "Electronics",
    stock: 8
  }
];

// 1. Display all products
console.log("=== ALL PRODUCTS ===");

products.forEach(product => {
  console.log(product.name, product.price);
});

// 2. Filter expensive products
console.log("\n=== EXPENSIVE PRODUCTS ===");

const expensiveProducts = products.filter(
  product => product.price > 40000
);

console.log(expensiveProducts);

// 3. Search a product
console.log("\n=== SEARCH PRODUCT ===");

const searchedProduct = products.find(
  product => product.name === "Laptop"
);

console.log(searchedProduct);

// 4. Apply 10% discount
console.log("\n=== DISCOUNTED PRICES ===");

const discountedProducts = products.map(product => ({
  ...product,
  discountedPrice: product.price * 0.9
}));

console.log(discountedProducts);

// 5. Calculate inventory value
console.log("\n=== INVENTORY VALUE ===");

const inventoryValue = products.reduce(
  (total, product) => {
    return total + product.price * product.stock;
  },
  0
);

console.log("Total Inventory:", inventoryValue);

// 6. Sort products by price
console.log("\n=== PRICE LOW TO HIGH ===");

const sortedProducts = [...products].sort(
  (a, b) => a.price - b.price
);

console.log(sortedProducts);

// 7. Check stock
console.log("\n=== STOCK STATUS ===");

const allAvailable = products.every(
  product => product.stock > 0
);

console.log("All products available:", allAvailable);
