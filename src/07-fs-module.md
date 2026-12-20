=========================================
📘 FS (File System) MODULE
=========================================

Definition

The fs module allows Node.js
to interact with files and folders.

It can

✓ Read Files
✓ Write Files
✓ Create Files
✓ Delete Files
✓ Rename Files
✓ Create Directories
✓ Delete Directories

Think

Node.js

↓

Operating System

↓

Hard Disk

=========================================
🧠 MEMORY TRICK
=========================================

FS

↓

File System

Think

"My File Manager"

Everything you do manually in Windows Explorer

↓

# Node.js can do using fs.

# 📘 THREE TYPES OF FS API

1.

Sync

↓

readFileSync()

↓

Blocking

---

2.

Callback

↓

readFile()

↓

Non Blocking

---

3.

Promise

↓

await fs.readFile()

↓

Modern Approach

Interview Tip

Prefer Promise API
for new applications.

=========================================
🎯 INTERVIEW ANSWER
=========================================

readFile()

↓

Asynchronous

↓

Non Blocking

↓

Uses Callback

↓

Recommended for Servers

---

readFileSync()

↓

Synchronous

↓

Blocking

↓

Stops Execution

↓

Useful for Startup Scripts
or CLI Tools

Never use readFileSync()

inside API requests.

=========================================
🧠 MEMORY TRICK
=========================================

READ

↓

Get File

---

WRITE

↓

Replace File

---

APPEND

↓

Add Content

---

UNLINK

↓

Delete File

---

RENAME

↓

Change Name

---

MKDIR

↓

Create Folder

---

READDIR

↓

List Files

Think

Computer File Explorer

↓

Every Button

↓

One fs Function
