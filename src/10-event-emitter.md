============================================================
📘 EVENT
============================================================

Definition

An Event is simply

"Something that happened."

Examples

✓ User Logged In

✓ File Uploaded

✓ Payment Completed

✓ HTTP Request Received

✓ Database Connected

Node.js

↓

Waits for Events

↓

Executes Callback

============================================================
🧠 MEMORY TRICK
============================================================

Think of a Doorbell.

Visitor

↓

Presses Doorbell

↓

Bell Rings

↓

You Open Door

Visitor

↓

emit()

Bell

↓

Event

You

↓

on()

Remember

EMIT

↓

"I am announcing something."

ON

↓

"I am listening."

============================================================
🧠 REAL WORLD THINKING
============================================================

Order Placed

↓

emit("orderPlaced")

↓

Email Service

↓

Inventory Service

↓

Invoice Service

↓

Analytics Service

One Event

↓

Many Listeners

Benefits

✓ Loose Coupling

✓ Easy Maintenance

✓ Scalable
