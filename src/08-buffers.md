============================================================
📦 BUFFER MODULE
============================================================

Definition

A Buffer is a temporary memory area used to store
raw binary data.

Node.js uses Buffers when working with:

✓ Files
✓ Images
✓ Videos
✓ Audio
✓ TCP Sockets
✓ HTTP Requests
✓ Streams

Think

Buffer

↓

Temporary Memory

↓

Stores Binary Data

============================================================
🧠 MEMORY TRICK
============================================================

Think of a Water Tank.

Water

↓

Flows into Tank

↓

Stored Temporarily

↓

Sent to Destination

Buffer works exactly the same.

Data

↓

Stored in Memory

↓

Processed

↓

Sent Forward

Buffer = Temporary Storage

============================================================
📘 MOST IMPORTANT METHODS
============================================================

Buffer.from()

↓

Creates Buffer

---

buffer.toString()

↓

Converts Buffer

↓

String

---

Buffer.alloc(size)

↓

Creates Empty Buffer

---

Buffer.concat()

↓

Merge Buffers

============================================================
🎯 INTERVIEW ANSWER
============================================================

Why Buffer?

JavaScript strings are designed for text.

Node.js works with binary data like

• Images
• Videos
• PDFs
• Audio
• Network Packets

A Buffer stores this binary data efficiently
in memory.

Node.js uses Buffers internally for

✓ File System
✓ Streams
✓ HTTP
✓ TCP Sockets

    ============================================================

# 🔥 QUICK REVISION

Buffer

↓

Temporary Memory

↓

Stores Binary Data

---

Buffer.from()

↓

Create Buffer

---

Buffer.alloc()

↓

Empty Buffer

---

Buffer.concat()

↓

Merge Buffers

---

buffer.toString()

↓

Convert Buffer

↓

String

---

Used In

✓ fs
✓ Streams
✓ HTTP
✓ TCP
✓ File Uploads

Because an image is binary data. Without specifying a text encoding like "utf8", Node.js returns the raw bytes as a Buffer so the application can process any type of file correctly.

Buffer Stream Chunk
Temporary memory Data transfer mechanism Small piece of data
Stores binary data Reads/writes data continuously Unit of data flowing through a stream
Exists in memory Exists during data flow Travels through the stream
