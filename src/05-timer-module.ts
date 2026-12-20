// =========================================
// 🧠 MEMORY TRICK
// =========================================

// Node.js Never Waits.

// Instead

// Register Callback

// ↓

// Continue Executing Code

// ↓

// Execute Callback Later

// Never imagine

// Wait...

// Wait...

// Wait...

// That's NOT how Node.js works.


// =========================================
// 🔥 QUICK REVISION
// =========================================

// setTimeout()

// ↓

// Runs Once

// -------------------------

// setInterval()

// ↓

// Runs Forever

// -------------------------

// clearTimeout()

// ↓

// Cancel Timeout

// -------------------------

// clearInterval()

// ↓

// Stop Interval

// -------------------------

// setImmediate()

// ↓

// Runs in Check Phase
// (after current I/O callbacks)

// -------------------------

// Node.js

// ↓

// Never Waits

// ↓

// Schedules Work

// ↓

// Continues Executing