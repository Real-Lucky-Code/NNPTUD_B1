// Câu 1:
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}
// Câu 2:
const products = [
    new Product(1, "iPhone 15 Pro", 35000000, 0, "Phones", true),
    new Product(2, "Samsung Galaxy S24", 28000000, 100, "Phones", true),
    new Product(3, "MacBook Air M2", 32000000, 33, "Laptops", true),
    new Product(4, "Dell XPS 13", 30000000, 20, "Laptops", false),
    new Product(5, "AirPods Pro", 6500000, 1000, "Accessories", true),
    new Product(6, "Logitech Mouse", 1200000, 0, "Accessories", false),
];
// Câu 3:
const NameAndPrice = products.map(p => ({
    name: p.name,
    price: p.price
}));
console.log("Câu 3:", NameAndPrice);
// Câu 4:
const isStockAvailable = products.filter(p => p.quantity > 0);
console.log("Câu 4:", isStockAvailable);

// Câu 5:
const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log("Câu 5:", hasExpensiveProduct);

// Câu 6:
const accessories = products.filter(p => p.category === "Accessories");
const AccessoriesAvailable = accessories.every(p => p.isAvailable === true);
console.log("Câu 6:", AccessoriesAvailable);

// Câu 7:
const totalInventoryValue = products.reduce((total, p) => {
    return total + (p.price * p.quantity);
}, 0);
console.log("Câu 7:", totalInventoryValue);

// Câu 8:
console.log("Câu 8: ");
for (const p of products) {
    console.log(`Name: ${p.name}, category: ${p.category}, isAvailable: ${p.isAvailable}`);
}

// Câu 9:
console.log("Câu 9: ");
for (const key in products[0]) {
    console.log("Thuộc tính:", key);
    console.log("Giá trị:", products[2][key]);
}

// Câu 10:
const sellingProducts = products.filter(p => p.isAvailable && p.quantity > 0).map(p => p.name);
console.log("Câu 10:", sellingProducts);