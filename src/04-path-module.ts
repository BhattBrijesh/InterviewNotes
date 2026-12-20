import path from "path";

const file = "/users/brijesh/photos/image.png";

console.log(path.basename(file));
console.log(path.dirname(file));
console.log(path.extname(file));    
// API	Purpose	Interview Priority
// path.join()	Join path segments	⭐⭐⭐⭐⭐
// path.resolve()	Absolute path	⭐⭐⭐⭐⭐
// path.basename()	Filename	⭐⭐⭐⭐
// path.dirname()	Parent directory	⭐⭐⭐⭐
// path.extname()	Extension	⭐⭐⭐⭐
// path.parse()	Break path into parts	⭐⭐⭐
// path.format()	Build path	⭐⭐⭐
// path.normalize()	Clean path	⭐⭐⭐

// Memory Trick 🧠

// Remember this sentence:

// JOIN = Connect

// RESOLVE = Find Full Address

console.log(path.basename(__filename));
console.log(path.dirname(__filename));
console.log(path.extname(__filename));

console.log(path.join("uploads", "images", "profile.png"));

console.log(path.resolve("uploads", "images", "profile.png"));

console.log(path.parse(__filename));

// =========================================
// 🎯 INTERVIEW ANSWER
// =========================================

// Relative Path

// • Depends on the current working directory.
// • Usually starts with ./ or ../
// • Changes based on where the program is executed.

// Absolute Path

// • Complete path from the root of the file system.
// • Independent of the current directory.
// • Always points to the same location.

console.log("process",process.cwd())
