function greet(name: string, callback: () => void) {
    console.log(`Hello ${name}`);
    callback();
}

greet("Brijesh", () => {
    console.log("Welcome!");
});

// =========================================
// 📘 CALLBACK
// =========================================

// Definition

// A callback is a function passed as an argument
// to another function so that it can be executed later.

// Syntax

// function first(callback){
//     callback();
// }

// first(() => {
//     console.log("Executed");
// });

// Think

// Function Inside Function

// The caller decides

// "When to execute"

// not

// "The function itself."

// =========================================
// 🧠 MEMORY TRICK
// =========================================

// Imagine ordering food.

// You tell the restaurant:

// "When the food is ready,
// call me."

// You DON'T wait in the kitchen.

// Restaurant

// ↓

// Food Ready

// ↓

// Calls You

// ↓

// Callback

// Remember

// "I'll call you later."

// That's literally a callback.