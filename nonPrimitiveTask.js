// Task 4: Use a Non-Primitive Data Type

// Create an object called customerOrder that stores:
// 	•	customerName
// 	•	bookTitle
// 	•	quantity
// 	•	totalPrice

// Example structure:

// const customerOrder = {
//    customerName: "...",
//    bookTitle: "...",
//    quantity: ...,
//    totalPrice: ...
// };

let customerOrder = {
  customerName: "Esther",
  bookTitle: "Javascript Basic",
  quantity: 3,
  totalPrice: 5000 * 3,
};

console.log("Customer Order Details:");
console.log("Customer Name: " + customerOrder.customerName);
console.log("Book Title: " + customerOrder.bookTitle);
console.log("Quantity: " + customerOrder.quantity);
console.log("Total Price: $ " + customerOrder.totalPrice);
