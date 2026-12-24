console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve()
  .then(() => {
    console.log("C");
    setTimeout(() => console.log("D"), 0);
  })
  .then(() => console.log("E"));
setTimeout(() => {
  console.log("F");
  Promise.resolve().then(() => console.log("GF"));
}, 0);
console.log("H");
console.log("k");
