<!-- =========================================================
              HOW NODE.JS WORKS INTERNALLY
=========================================================

                Your JavaScript Code
                        │
                        ▼
              Node.js Runtime (C++)
                        │
        ┌───────────────┼────────────────┐
        ▼               ▼                ▼
    V8 Engine      Node.js APIs      C++ Bindings
   (Executes JS)  (fs, http, etc.)       │
                                         ▼
                                      libuv
                                         │
                    ┌────────────────────┴──────────────────┐
                    ▼                                       ▼
            Operating System APIs                  Thread Pool
                    │
                    ▼
             Disk / Network / Timers -->

             ============================================================

# 📘 NODE.JS

Definition

Node.js is a JavaScript Runtime.

It is written mainly in C++.

Responsibilities

✓ Runs JavaScript

✓ Provides Node APIs

✓ Uses V8 Engine

✓ Uses libuv

Think

JavaScript

↓

Node.js

↓

Operating System

============================================================
📘 V8 ENGINE
============================================================

Definition

V8 is Google's JavaScript Engine.

Responsibilities

✓ Parse JavaScript

✓ Compile to Machine Code

✓ Execute JavaScript

V8 DOES NOT know

✗ Files

✗ HTTP

✗ Timers

✗ Database

Remember

V8

=

JavaScript Engine Only

============================================================
🧠 C++ BINDING
============================================================

JavaScript

Cannot Talk Directly

↓

Needs Translator

↓

C++ Binding

↓

Native C++ Code

Think

English

↓

Translator

↓

Japanese

============================================================
🔥 NODE.JS ARCHITECTURE
============================================================

JavaScript

↓

Node.js Runtime

↓

V8

↓

C++ Binding

↓

libuv

↓

Operating System

---

JavaScript

↓

Business Logic

---

V8

↓

Executes JavaScript

---

Node.js

↓

Provides APIs

---

C++ Binding

↓

Bridge JS ↔ Native Code

---

libuv

↓

Async I/O

↓

Event Loop

↓

Thread Pool

---

Operating System

↓

Reads Files

↓

Network

↓

Timers
