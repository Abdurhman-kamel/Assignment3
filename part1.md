### 1. What is the Node.js Event Loop?

The Event Loop allows Node.js to handle asynchronous operations without blocking the main thread. It checks for completed tasks and executes their callbacks.

### 2. What is Libuv and What Role Does It Play in Node.js?

Libuv is a library used by Node.js to handle asynchronous operations. It manages the Event Loop and Thread Pool.

### 3. How Does Node.js Handle Asynchronous Operations Under the Hood?

Node.js sends asynchronous operations to the operating system or Thread Pool. When the operation finishes, its callback is executed by the Event Loop.

### 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?

- Call Stack: Executes the functions.
- Event Queue: Holds callbacks waiting to be executed.
- Event Loop: Checks the Call Stack and manages callback execution.

### 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size?

The Thread Pool is a group of threads used to handle some tasks in the background, like file system operations.

The default size is 4 threads. We can change it using the `UV_THREADPOOL_SIZE` environment variable.

### 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?

- Blocking: Stops other code from running until the operation finishes.
- Non-Blocking: Allows other code to run while waiting for the operation to finish.
