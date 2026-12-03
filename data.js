// Restaurant + menu data (menu item = [name, price, isVeg])
const RESTAURANTS = [
  { id: 1, name: "Royal Biryani House", cuisine: ["Biryani", "North Indian"], rating: 4.4, time: 32, cost: 400, veg: false, offer: "20% OFF up to ₹100", icon: "🍛", color: "#ffe0b2",
    menu: [["Chicken Dum Biryani", 289, 0], ["Mutton Biryani", 389, 0], ["Paneer Biryani", 249, 1], ["Raita", 49, 1]] },
  { id: 2, name: "Pizza Corner", cuisine: ["Pizza"], rating: 4.2, time: 28, cost: 500, veg: false, offer: "Buy 1 Get 1", icon: "🍕", color: "#ffcdd2",
    menu: [["Margherita", 199, 1], ["Pepperoni Pizza", 349, 0], ["Farmhouse", 299, 1], ["Garlic Bread", 129, 1]] },
  { id: 3, name: "Burger Barn", cuisine: ["Burger"], rating: 3.9, time: 22, cost: 300, veg: false, offer: "₹125 OFF above ₹249", icon: "🍔", color: "#fff9c4",
    menu: [["Aloo Tikki Burger", 99, 1], ["Chicken Zinger", 169, 0], ["Peri Peri Fries", 89, 1], ["Cold Coffee", 109, 1]] },
  { id: 4, name: "Udupi Tiffins", cuisine: ["South Indian"], rating: 4.6, time: 25, cost: 200, veg: true, offer: "Free delivery", icon: "🥞", color: "#c8e6c9",
    menu: [["Masala Dosa", 80, 1], ["Idli Vada (3 pcs)", 70, 1], ["Ghee Pongal", 90, 1], ["Filter Coffee", 35, 1]] },
  { id: 5, name: "Dragon Wok", cuisine: ["Chinese"], rating: 4.1, time: 35, cost: 450, veg: false, offer: "15% OFF", icon: "🥡", color: "#ffccbc",
    menu: [["Veg Hakka Noodles", 169, 1], ["Chicken Manchurian", 219, 0], ["Schezwan Fried Rice", 189, 1], ["Spring Rolls", 129, 1]] },
  { id: 6, name: "Punjab Tadka", cuisine: ["North Indian"], rating: 4.5, time: 38, cost: 550, veg: false, offer: "₹75 OFF above ₹349", icon: "🍲", color: "#ffe0b2",
    menu: [["Butter Chicken", 329, 0], ["Dal Makhani", 229, 1], ["Paneer Tikka Masala", 269, 1], ["Butter Naan", 45, 1]] },
  { id: 7, name: "Sweet Tooth", cuisine: ["Desserts"], rating: 4.7, time: 20, cost: 250, veg: true, offer: "Flat ₹50 OFF", icon: "🍰", color: "#f8bbd0",
    menu: [["Chocolate Truffle Cake", 149, 1], ["Gulab Jamun (2)", 69, 1], ["Brownie Sundae", 159, 1], ["Rasmalai", 99, 1]] },
  { id: 8, name: "Green Bowl", cuisine: ["North Indian", "Chinese"], rating: 3.8, time: 30, cost: 350, veg: true, offer: "10% OFF", icon: "🥗", color: "#dcedc8",
    menu: [["Rajma Chawal", 149, 1], ["Veg Thali", 199, 1], ["Chilli Paneer", 179, 1], ["Sweet Lassi", 69, 1]] }
];

module.exports = RESTAURANTS;
