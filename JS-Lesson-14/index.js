
function placeOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        orderId: 1001,
        product: "Laptop",
        price: 150000
      });
    }, 1500);
  });
}

function processPayment(order) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const paymentSuccessful = true;

      if (paymentSuccessful) {
        resolve({
          ...order,
          payment: "Paid"
        });
      } else {
        reject(new Error("Payment failed"));
      }
    }, 1500);
  });
}

function shipOrder(order) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...order,
        status: "Shipped"
      });
    }, 1500);
  });
}

console.log("E-commerce system is started");

placeOrder()
  .then((order) => {
    console.log("1. Order placed:", order);
    return processPayment(order);
  })
  .then((paidOrder) => {
    console.log("2. Payment method completed:", paidOrder);
    return shipOrder(paidOrder);
  })
  .then((shippedOrder) => {
    console.log("3. Order shipped:", shippedOrder);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  })
  .finally(() => {
    console.log("Order process is finished");
  });
