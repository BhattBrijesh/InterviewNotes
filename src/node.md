============================================================
NODE.JS ARCHITECTURE
============================================================

## DEFINITION

Node.js is an open-source, cross-platform JavaScript runtime
built on the V8 engine.

It uses an event-driven, non-blocking I/O architecture.

## PROBLEM IT SOLVES

1. Execute JavaScript outside the browser.
2. Build backend applications and HTTP servers.
3. Handle concurrent I/O operations efficiently.
4. Access filesystem, network and OS resources.

## COMPONENT RESPONSIBILITY

JavaScript Business logic
Node.js Runtime environment and APIs
V8 Executes JavaScript
C++ Bindings Bridge between JS and native code
libuv Event loop, thread pool, async I/O
Operating System Performs actual system operations

## INTERNAL FLOW (ASYNC FILE I/O)

JavaScript
|
V
V8 executes Node.js API
|
V
Native C++ Bindings
|
V
libuv
|
V
Operating System
|
V
Operation completes
|
V
Event Loop / Completion handling
|
V
V8 executes callback

## IMPORTANT INTERVIEW POINTS

- Node.js is NOT a programming language.
- Node.js is NOT a framework.
- Express.js is a framework.
- V8 executes JavaScript.
- libuv does not execute JavaScript.
- JavaScript normally runs on a single main thread.
- Node.js internally uses multiple threads.
- Not every async operation uses the thread pool.
- CPU-intensive JavaScript can block the event loop.

## MEMORY TRICK

JS = Logic
Node.js = Environment
V8 = Executor
Binding = Translator
libuv = Coordinator
OS = Worker

============================================================
