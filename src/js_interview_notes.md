# JavaScript interview notes | React and Node.js

## Five minutes before the interview

- **Output questions** — Write down synchronous logs first. Track when each microtask becomes ready. Finish the current callback before running queued work.
- **Promises** — The executor runs immediately. Calling `resolve()` lets the next line run. A registered handler runs later.
- **this** — For a regular method, inspect the call. For an arrow, look outward to the nearest enclosing `this` binding.
- **Closures** — A function retains access to a variable. A string computed earlier can still contain an old value.
- **React updates** — Copy each level you change. A spread copies only one level.
- **Interview answers** — Give the definition, explain the mechanism, then use one project example.

Use **Ctrl+Shift+V** for VS Code preview and **Ctrl+Shift+O** to jump to a heading. Run each code block separately. Browser examples use the DOM.

[Scope](#scope-and-functions) · [Async](#execution-and-async) · [Objects](#objects-and-performance) · [Types](#values-and-types) · [Practical JS](#practical-javascript) · [Browser](#browser-and-advanced-topics)

## Scope and functions

### 01. Hoisting

JavaScript prepares bindings before executing the statements in a scope. The source code stays in place.

| Declaration                   | Early read         | Scope                 | Reassign    |
| ----------------------------- | ------------------ | --------------------- | ----------- |
| var                           | undefined          | Function or top level | Yes         |
| let                           | ReferenceError     | Block                 | Yes         |
| const                         | ReferenceError     | Block                 | No          |
| Ordinary function declaration | Function available | Enclosing scope       | Usually yes |

### 02. Temporal dead zone

- A lexical binding exists but stays uninitialized from scope entry until initialization.
- Even `typeof x` throws during this period. For a completely undeclared name, `typeof missing` returns the string `"undefined"`.

### 03. Shadowing

An inner declaration hides the same outer name throughout its scope, including the temporal dead zone.

```js
let score = 100;
function show() {
  // console.log(score); // Uncomment to see ReferenceError
  let score = 25;
  console.log(score);
}
show(); // 25
console.log(score); // 100
```

### 04. Lexical scope

The location where you define a function determines which surrounding variables it can access.

### 05. Scope chain

JavaScript looks for a name locally, then in enclosing scopes. Lookup stops at the first matching binding. Reading an unresolvable name normally throws ReferenceError.

```js
const city = "Chandigarh";
function printCity() {
  console.log(city);
}
function run() {
  const city = "Delhi";
  printCity();
}
run(); // Chandigarh. printCity was defined outside run.
```

### 06. Closures

A function keeps access to its lexical environment even after the enclosing call returns. Each factory call creates fresh local bindings.

```js
function counter() {
  let count = 0;
  const initial = "Count is " + count;
  return {
    increment() {
      return ++count;
    },
    display() {
      console.log(initial, count);
    },
  };
}
const a = counter(),
  b = counter(),
  alias = a;
console.log(a.increment(), alias.increment(), b.increment()); // 1 2 1
a.display(); // Count is 0 2
```

- The alias shares the counter. The string was calculated once. Build the string inside display to show the latest count.
- In React, callbacks from earlier renders can retain older props or state. Check effect dependencies and use functional state updates when the next value depends on the previous one.
- In a loop from 1 through 3, delayed callbacks sharing `var i` see 4 after the loop. With `let i`, each iteration gets its own binding and prints 1, 2, 3.

### 07. Currying

Convert a multi-argument function into a chain of one-argument functions. Supplying some arguments in advance is partial application.

```js
const discount = (percent) => (price) => price * (1 - percent / 100);
const tenOff = discount(10);
console.log(tenOff(500)); // 450
```

### 08. Function declaration vs expression

- `function run() {}` is available before its declaration in an ordinary function body.
- `var run = function () {}` starts as undefined. Calling it before assignment throws TypeError.
- `const run = () => {}` is in the TDZ before initialization. Calling it early throws ReferenceError.

### 09. Regular vs arrow functions

- Regular functions have their own arguments and this bindings. Arrows inherit them. Use rest parameters to collect an arrow's arguments.
- Arrows cannot be constructors. An object literal creates no this binding.
- Use method syntax for an object method that needs the receiver. Use an inner arrow to retain that receiver.

### 10. The this keyword

```js
"use strict";
const user = {
  name: "Brijesh",
  show() {
    const arrow = () => console.log(this.name);
    function regular() {
      console.log(this);
    }
    arrow();
    regular();
  },
};
const other = { name: "Rahul", show: user.show };
other.show(); // Rahul, then undefined
```

- The call `other.show()` sets this to other. The arrow inherits it. The plain call `regular()` gets undefined in strict mode.
- If this is undefined, `this.name` throws TypeError and `this?.name` evaluates to undefined.
- For an arrow directly inside a top-level object literal, check the file. Top-level this is initially module.exports in a Node CommonJS file, undefined in an ES module, and window in a classic browser script.
- **Yaad rakho** — Arrow mile toh bahar dekho. Regular function mile toh uska call dekho.

### 11. call, apply and bind

```js
function intro(city, country) {
  return [this.name, city, country].join(", ");
}
const user = { name: "Brijesh" };
console.log(intro.call(user, "Chandigarh", "India"));
console.log(intro.apply(user, ["Chandigarh", "India"]));
const later = intro.bind(user, "Chandigarh");
console.log(later("India")); // All three print Brijesh, Chandigarh, India
```

- Call invokes immediately with separate arguments. Apply invokes immediately with an array-like list. Bind returns a new function and can preset arguments.
- None can override an arrow's lexical this.

## Execution and async

### 12. Execution context

An execution context tracks the code currently running, its variable environment and access to this. Each function call gets a fresh context.

### 13. Call stack

Last in, first out. A caller pauses during a nested call and resumes at the next statement when that call returns.

```js
function first() {
  console.log(1);
  second();
  console.log(2);
}
function second() {
  console.log(3);
  third();
  console.log(4);
}
function third() {
  console.log(5);
}
first();
console.log(6); // Full order 1 3 5 4 2 6
```

### 14. Synchronous vs asynchronous

- Synchronous work occupies the current thread until it completes. Asynchronous APIs can let other work proceed during a wait.
- Concurrency allows overlapping progress. Parallelism means simultaneous execution.
- An async function with a long CPU loop can still block the main thread.

### 15. Event loop

The runtime schedules ready work and runs callbacks when JavaScript can execute them. A zero-delay timer waits for a later opportunity. Its delay is a threshold, never a precise deadline.

- **Browser** — Finish the current task, drain microtasks, then the browser can render and choose another task.
- **Node.js** — Timers run eligible timer callbacks, poll handles I/O, check runs setImmediate, and close handles certain close events. Pending callbacks and internal preparation also have phases.
- In ordinary CommonJS startup code, pending process.nextTick callbacks run before Promise microtasks. ES module evaluation and scheduling inside a running microtask can change the order.
- Top-level setImmediate vs setTimeout with zero delay has no reliable fixed order. Inside an I/O callback, setImmediate normally wins.

### 16. Microtasks and timers

```js
console.log(1);
setTimeout(() => {
  console.log(2);
  Promise.resolve().then(() => console.log(3));
  console.log(4);
}, 0);
setTimeout(() => console.log(5), 0);
Promise.resolve().then(() => console.log(6));
console.log(7);
// Expected order 1 7 6 2 4 3 5
```

- Finish the script (1, 7), drain microtasks (6), finish the first timer (2, 4), drain its microtask (3), then run the next timer (5).
- A nested microtask joins the end of the queue. If 5 is already queued when 3 schedules 4, the order is 3, 5, 4.
- Continuously adding microtasks can delay timers and UI updates.

### 17. Promises and async/await

- Promise states are pending, fulfilled and rejected. Fulfilled or rejected means settled.
- The executor runs immediately. Calling resolve with a plain value fulfills the promise. Resolving with another promise adopts its eventual outcome.
- An async function returns a promise. It runs synchronously up to its first await. Even awaiting a number resumes later through a microtask.
- A thrown error in an async function rejects its returned promise.

```js
console.log(1);
new Promise((resolve) => {
  console.log(2);
  setTimeout(() => {
    console.log(3);
    resolve();
    console.log(4);
  }, 0);
  console.log(5);
}).then(() => console.log(6));
console.log(7);
// 1 2 5 7 3 4 6
```

**Why 4 before 6?** The timer callback still has one line to execute. The queued handler waits until the callback finishes.

```js
async function test() {
  console.log(1);
  await 100;
  console.log(2);
}
test();
Promise.resolve().then(() => console.log(3));
console.log(4); // Full order 1 4 2 3
```

### 18. Promise combinators

Assume A succeeds at 3 seconds, B rejects at 1 second and C succeeds at 2 seconds. All start together.

| Method             | Decision                | Outcome                       |
| ------------------ | ----------------------- | ----------------------------- |
| Promise.all        | Needs every fulfillment | Rejects with B at 1 s         |
| Promise.allSettled | Waits for every outcome | A, B, C status records at 3 s |
| Promise.race       | First settlement        | Rejects with B at 1 s         |
| Promise.any        | First fulfillment       | Fulfills with C at 2 s        |

- all and allSettled preserve input order in their result arrays. any rejects with AggregateError if every input rejects.
- These methods do not automatically cancel remaining requests. Use AbortController for APIs that support cancellation.
- A dashboard with independent widgets can use allSettled to show partial results. Use all when every result is required.

## Objects and performance

### 19. Shallow and deep copies

```js
const a = { address: { city: "Chandigarh" } };
const b = { ...a };
const c = structuredClone(a);
b.address.city = "Delhi";
c.address.city = "Mumbai";
console.log(a.address.city, b.address.city, c.address.city); // Delhi Delhi Mumbai
console.log(a === b, a.address === b.address); // false true
```

- Assignment shares the object. Spread and Object.assign copy one level. structuredClone handles many nested data types and cycles, but fails on functions.
- JSON round trips lose undefined object properties and turn dates into strings. Circular references cause errors.
- React update pattern — `setUser(prev => ({ ...prev, address: { ...prev.address, city } }))`.

### 20. Debouncing and throttling

- **Trailing debounce** waits for a quiet period. Use it for search suggestions. Keep the same wrapper across keystrokes.
- **Leading throttle** runs immediately and ignores calls during the interval. Use it for scroll position checks.
- Closures keep the timer or timestamp between calls. Declaring them inside the returned function would reset them every time.

```js
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
function throttle(fn, delay) {
  let last = -Infinity;
  return function (...args) {
    const now = performance.now();
    if (now - last < delay) return;
    last = now;
    return fn.apply(this, args);
  };
}
const search = debounce(console.log, 100);
search("R");
search("Re");
search("React"); // Only React after the pause
```

With 100 events at 100 ms intervals from 0 through 9900 ms and a 1 s delay, expect 100 direct calls, 1 trailing debounce call and 10 leading throttle calls under ideal timing.

### 21. Prototypes and inheritance

An object can inherit properties from another object. Methods on a prototype can serve many instances.

```js
const parent = {
  greet() {
    return this.name;
  },
};
const child = Object.create(parent);
child.name = "Brijesh";
console.log(child.greet()); // Brijesh
console.log(Object.hasOwn(child, "greet"), "greet" in child); // false true
```

### 22. Prototype chain

- Reading a property checks the object, then successive prototypes until null. A missing property normally returns undefined.
- Arrays inherit from Array.prototype, then Object.prototype. Inspect links with Object.getPrototypeOf.
- Scope lookup finds a variable like `user`. Prototype lookup helps find a property like `user.greet`.

### 23. Constructors and new

For an ordinary constructor, new creates an object, links its prototype, calls the constructor with that object as this and returns the instance unless the constructor returns another object.

```js
function User(name) {
  this.name = name;
}
User.prototype.greet = function () {
  return this.name;
};
const a = new User("Amit"),
  b = new User("Rahul");
console.log(a.greet === b.greet); // true
console.log(Object.getPrototypeOf(a) === User.prototype); // true
```

### 24. Classes and OOP

- **Encapsulation** controls access to state, such as a private field.
- **Abstraction** exposes an operation while hiding its internal steps.
- **Inheritance** lets a subclass reuse base behaviour with extends.
- **Polymorphism** lets callers use one method name with different implementations.
- Instance methods live on the prototype. Static methods belong to the class. In a derived constructor, call super before accessing this.

```js
class Account {
  #balance = 0;
  deposit(amount) {
    if (!Number.isFinite(amount) || amount <= 0)
      throw new RangeError("Invalid amount");
    this.#balance += amount;
  }
  summary() {
    return String(this.#balance);
  }
}
class RupeeAccount extends Account {
  summary() {
    return "₹" + super.summary();
  }
}
const account = new RupeeAccount();
account.deposit(500);
console.log(account.summary()); // ₹500
```

## Values and types

### 25. Primitives and objects

- Seven primitive types — string, number, boolean, undefined, null, bigint and symbol. Primitive values are immutable.
- Arrays and functions are objects. Separate objects have distinct identities even with the same contents.
- A const binding cannot be reassigned. Its object can still be modified.

### 26. Passing arguments by value

JavaScript copies argument values. For an object, both caller and parameter initially refer to the same object.

```js
function update(user) {
  user.name = "Rahul"; // Mutates the shared object
  user = { name: "Amit" }; // Reassigns the local parameter
}
const person = { name: "Brijesh" };
update(person);
console.log(person.name); // Rahul
```

### 27. Coercion and conversion

Implicit coercion happens during operations. Explicit conversion uses Number, String or Boolean. After primitive conversion, binary + concatenates if either operand is a string.

```js
console.log(1 + 2 + "3"); // "33"
console.log("1" + 2 + 3); // "123"
console.log("5" - 2); // 3
console.log(Number("25px")); // NaN
console.log(parseInt("25px", 10)); // 25
console.log(Number(null), Number(undefined)); // 0 NaN
```

### 28. Loose and strict equality

- Prefer `===` for predictable comparisons. Loose equality `==` applies conversion rules.
- `5 == "5"` is true. `5 === "5"` is false.
- `null == undefined` is true. `null == 0` is false.
- `[] == false` is true through coercion. `[] === []` is false because the arrays are distinct.

### 29. Truthy and falsy values

- Common falsy values are false, 0, -0, 0n, empty string, null, undefined and NaN. Browsers also have the legacy document.all exception.
- Empty arrays, empty objects, "0" and "false" are truthy.
- For an array, check `users.length > 0` before rendering a list. In JSX, `users.length && ...` can render a literal zero.

### 30. null, undefined and NaN

| Value     | Typical meaning        | typeof                          |
| --------- | ---------------------- | ------------------------------- |
| null      | Deliberately empty     | "object" for historical reasons |
| undefined | Missing value          | "undefined"                     |
| NaN       | Invalid numeric result | "number"                        |

- NaN is unequal to itself. Use Number.isNaN for an exact check. Global isNaN coerces first.
- Use Array.isArray for arrays. Use Number.isFinite when validating numeric inputs after parsing.

## Practical JavaScript

### 31. First-class and higher-order functions

Functions are values you can store, pass or return. A higher-order function takes a function or returns one. In `[1, 2].map(n => n * 2)`, map is higher-order and the arrow is its callback.

### 32. Pure and impure functions

- Pure calculations depend on inputs and have no observable side effects. Example — `const total = (price, qty) => price * qty`.
- Mutating shared data, making API calls or reading changing global state makes behaviour impure. Keep React rendering pure.

### 33. Callbacks and callback hell

A callback is a function another function invokes. Array map invokes synchronously. A timer invokes later. Deep nesting complicates errors and control flow. Use named functions or await Promise-based APIs for dependent steps.

### 34. Array methods

| Need             | Method                         | Key detail                            |
| ---------------- | ------------------------------ | ------------------------------------- |
| Transform        | map                            | New array                             |
| Select matches   | filter                         | New array, possibly empty             |
| Combine          | reduce                         | Give an initial value for empty input |
| Run side effects | forEach                        | Returns undefined                     |
| First match      | find / findIndex               | Missing gives undefined / -1          |
| Any / all        | some / every                   | Empty array gives false / true        |
| Membership       | includes                       | Can find NaN                          |
| Copy a range     | slice(start, end)              | End excluded                          |
| Edit in place    | splice(start, count, ...items) | Returns removed elements              |
| Numeric sort     | sort((a,b) => a-b)             | Mutates. Use toSorted for a copy      |

```js
const words = "the cat the cat dog the".split(" ");
const counts = new Map();
for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
const topTwo = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 2);
console.log(topTwo); // [["the", 3], ["cat", 2]]
```

Each entry is [word, count]. Index 1 selects frequency. Subtracting in reverse order puts larger counts first.

**Async trap** — forEach ignores returned promises. For independent saves use `await Promise.all(users.map(u => saveUser(u)))`. For ordered saves use `for (const u of users) await saveUser(u)` inside an async function. Limit concurrency for large batches.

### 35. Spread and rest

- Spread expands values, as in `Math.max(...scores)` or `{ ...user, active: true }`.
- Rest collects values, as in `function sum(...nums) { return nums.reduce((a,b) => a+b, 0); }`.

### 36. Destructuring

```js
const user = { name: "Brijesh", city: null };
const { name: username, city = "Delhi", active = true } = user;
console.log(username, city, active); // Brijesh null true
```

Defaults apply to undefined. Explicit null survives. Array destructuring uses position, as in `const [first, ...others] = users`.

### 37. Optional chaining and nullish coalescing

- `response?.data?.discount ?? 10` falls back to 10 for null or undefined and preserves a valid zero.
- Logical OR uses the fallback for every falsy value, including 0, false and the empty string.
- Optional chaining still requires a declared root identifier.

### 38. Freeze vs seal

Both prevent adding and deleting own properties. Seal allows changes to existing writable properties. Freeze also makes own data properties non-writable. Both are shallow, so nested objects can still change.

### 39. Map, Set, WeakMap and WeakSet

- Map stores key-value pairs with arbitrary keys. Ordinary object property keys are strings or symbols.
- Set stores unique values. `[...new Set([1, 1, 2])]` produces [1, 2]. Separate object instances remain distinct.
- WeakMap holds keys weakly. WeakSet holds members weakly. Objects and non-registered symbols are eligible. Neither exposes iteration or size.
- Example — associate metadata with a DOM element without keeping the element alive through the key alone.

### 40. Memoization

Reuse a previous calculation for the same inputs. Include every relevant input in the cache key and plan when to clear cached results.

```js
function memoizeOneArg(fn) {
  const cache = new Map();
  return (x) => {
    if (!cache.has(x)) cache.set(x, fn(x));
    return cache.get(x);
  };
}
const square = memoizeOneArg((n) => n * n);
console.log(square(5), square(5)); // 25 25, computed once
```

Use this version for pure single-argument functions. In React, useMemo can reuse an expensive calculation while dependencies stay equal.

### 41. CommonJS and ES modules

| Feature            | Node CommonJS            | ES module |
| ------------------ | ------------------------ | --------- |
| Explicit extension | .cjs                     | .mjs      |
| Load               | require                  | import    |
| Export             | module.exports           | export    |
| Top-level this     | Initially module.exports | undefined |
| Strict mode        | Optional                 | Automatic |
| Top-level await    | No                       | Yes       |

Use package.json with `"type": "module"` to make the intended format of .js files explicit. Static imports help build tools analyze dependencies.

### 42. Error handling

- Throw Error objects for useful stack traces. Catch errors where you can recover or add context. Use finally for cleanup.
- ReferenceError usually indicates a missing or uninitialized binding. TypeError indicates an invalid operation. RangeError signals an invalid range.
- A surrounding synchronous try/catch finishes before a timer callback executes. Handle errors in the callback or reject a promise and await it inside try.

```js
async function loadUser(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}
// Inside an async caller, use try { await loadUser(url); } catch (err) { ... }
```

Fetch can fulfill on HTTP 404 or 500. Check response.ok explicitly.

## Browser and advanced topics

### 43. Capturing and bubbling

A click travels down through ancestor capture listeners, reaches the target, then bubbles up through ancestors. Use `{ capture: true }` to register a capture listener. Some events, including focus, do not bubble.

### 44. Event delegation

One parent listener can handle clicks on dynamically inserted children. target identifies the origin and currentTarget identifies the element handling the event.

```js
// Browser example. The page contains a #list with buttons carrying data-id.
const list = document.querySelector("#list");
list.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (!button || !list.contains(button)) return;
  console.log(button.dataset.id);
});
```

Using closest also handles a click on an icon nested inside the button.

### 45. Event controls

- preventDefault cancels a cancelable default action, such as ordinary form navigation, when the listener allows cancellation.
- stopPropagation prevents further propagation. Other listeners on the same element may still run.
- stopImmediatePropagation also prevents remaining listeners on that element from running.

### 46. Browser storage and cookies

| Mechanism      | Lifetime and scope                                                 | Example    |
| -------------- | ------------------------------------------------------------------ | ---------- |
| localStorage   | Same origin, persists across sessions until cleared or evicted     | Theme      |
| sessionStorage | Origin and tab session, survives reload                            | Form step  |
| Cookies        | Matching requests under cookie rules, session or configured expiry | Session ID |

- Web Storage is synchronous and stores strings. Serialize plain data with JSON.stringify and handle missing or invalid data when reading.
- Cookies can accompany requests automatically. HttpOnly restricts script access, Secure restricts transport, and SameSite controls cross-site inclusion. A single flag cannot prevent every XSS or CSRF risk.

### 47. Garbage collection and memory leaks

- Garbage collection reclaims unreachable objects. Even circular references can be collected if unreachable.
- Leaks arise when references keep unused data reachable. Look for timers, event listeners, subscriptions and unbounded caches.
- In React effects, return cleanup and remove the same listener reference you registered.

```js
// React component body, with useEffect imported
useEffect(() => {
  const resize = () => console.log(window.innerWidth);
  window.addEventListener("resize", resize);
  return () => window.removeEventListener("resize", resize);
}, []);
```

### 48. Web Workers

Use a worker for CPU-heavy tasks such as parsing a large CSV. Workers run separately, exchange messages with postMessage and have no direct DOM access. Account for the cost of transferring data. Node offers worker_threads for CPU-heavy JavaScript.

### 49. Iterators and generators

An iterator's next method returns a value and a done flag. A generator creates an iterator that can pause at yield and resume on demand.

```js
function* ids() {
  yield 10;
  yield 20;
}
const it = ids();
console.log(it.next()); // { value: 10, done: false }
console.log(it.next()); // { value: 20, done: false }
console.log(it.next()); // { value: undefined, done: true }
```

### 50. Polyfills

A polyfill supplies missing runtime behaviour. A transpiler rewrites syntax. In interviews, explain how you would implement a method before writing the loop.

```js
// Teaching implementation for arrays. Leaves built-in prototypes unchanged.
function myMap(array, callback, thisArg) {
  if (typeof callback !== "function")
    throw new TypeError("Expected a function");
  const length = array.length;
  const result = new Array(length);
  for (let i = 0; i < length; i++) {
    if (i in array) result[i] = callback.call(thisArg, array[i], i, array);
  }
  return result;
}
console.log(myMap([1, 2, 3], (n) => n * 2)); // [2, 4, 6]
```

This example preserves sparse holes and passes value, index and source array. A full standards-compatible polyfill also handles array-like receivers, subclasses and other edge cases.

## Final interview checklist

- [ ] Explain why a detached strict method can throw when reading this.name.
- [ ] Trace a Promise executor, a timer, a nested microtask and an await.
- [ ] Write debounce and throttle from memory. Explain where the timer lives.
- [ ] Update nested React state without mutating the previous object.
- [ ] Choose a Promise method for a dashboard that tolerates partial failure.
- [ ] Count words with Map and explain the descending comparator.
- [ ] Explain event delegation using a click on a button's nested icon.
