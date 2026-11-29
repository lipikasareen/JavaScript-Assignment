
// =====================================
// PART 1: ARRAY OPERATIONS
// =====================================

let courses = [
    "MERN Stack Development",
    "Web Development",
    "Database Management",
    "Cloud Computing"
];

// 1. Display the number of available courses
console.log("1. Number of Available Courses:");
console.log(courses.length);

// 2. Add a new course to the array
courses.push("Data Structures");

// 3. Display the updated course array
console.log("2. Updated Course Array:");
console.log(courses);

// 4. Check whether MERN Stack Development is present
console.log("3. Check MERN Stack Development:");
console.log(courses.includes("MERN Stack Development"));


// =====================================
// PART 2: OBJECT OPERATIONS
// =====================================

let product = {
    name: "Wireless Mouse",
    price: 800,
    category: "Computer Accessories",
    stock: 25
};

// 1. Display the product name and price
console.log("4. Product Name:");
console.log(product.name);

console.log("Product Price:");
console.log(product.price);

// 2. Change the price to 750
product.price = 750;

// 3. Add a new property brand
product.brand = "Logitech";

// 4. Display the updated product object
console.log("5. Updated Product Object:");
console.log(product);
