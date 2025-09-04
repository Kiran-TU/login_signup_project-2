// 1. Store menu items with prices (Strings, Numbers, Array, Objects)
const menu = [
    { item: "Pizza", price: 250 },
    { item: "Burger", price: 120 },
    { item: "Pasta", price: 180 },
    { item: "Coffee", price: 80 }
];

// Display menu
console.log("===== MENU =====");
menu.forEach((food, index) => {
    console.log(`${index + 1}. ${food.item} - ₹${food.price}`);
});

// 2. Take customer's order (Conditional Statement)
let customerOrder = ["Pizza", "Coffee"]; // Example order
let orders = []; // To store valid orders

customerOrder.forEach(orderItem => {
    let found = menu.find(menuItem => menuItem.item.toLowerCase() === orderItem.toLowerCase());
    if (found) {
        orders.push(found);
    } else {
        console.log(`❌ Sorry, we don't have ${orderItem} in the menu.`);
    }
});

// 3. Calculate total price with discounts (Operators)
let totalPrice = 0;
orders.forEach(item => totalPrice += item.price);

// Apply discount if total > ₹300
let discount = 0;
if (totalPrice > 300) {
    discount = totalPrice * 0.1; // 10% discount
    totalPrice -= discount;
}

// 4. Loop through orders to display them
console.log("\n===== YOUR ORDER =====");
orders.forEach((item, index) => {
    console.log(`${index + 1}. ${item.item} - ₹${item.price}`);
});

console.log(`\nDiscount Applied: ₹${discount.toFixed(2)}`);
console.log(`Total Price: ₹${totalPrice.toFixed(2)}`);
