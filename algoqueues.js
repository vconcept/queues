// Array-based Queue (Fixed size)
class ArrayQueue {
    constructor(size) {
        this.queue = new Array(size);
        this.front = -1;
        this.rear = -1;
        this.size = size;
    }

    enqueue(element) {
        if (this.rear === this.size - 1) {
            throw new Error("Queue is full");
        }
        if (this.front === -1) {
            this.front = 0;
        }
        this.rear++;
        this.queue[this.rear] = element;
    }

    dequeue() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty");
        }
        const element = this.queue[this.front];
        if (this.front === this.rear) {
            this.front = -1;
            this.rear = -1;
        } else {
            this.front++;
        }
        return element;
    }

    isEmpty() {
        return this.front === -1;
    }

    peek() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty");
        }
        return this.queue[this.front];
    }
}

// Linked List-based Queue (Dynamic size)
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedListQueue {
    constructor() {
        this.front = null;
        this.rear = null;
    }

    enqueue(element) {
        const newNode = new Node(element);
        if (this.rear === null) {
            this.front = newNode;
            this.rear = newNode;
        } else {
            this.rear.next = newNode;
            this.rear = newNode;
        }
    }

    dequeue() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty");
        }
        const element = this.front.data;
        this.front = this.front.next;
        if (this.front === null) {
            this.rear = null;
        }
        return element;
    }

    isEmpty() {
        return this.front === null;
    }

    peek() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty");
        }
        return this.front.data;
    }
}

// Min-Heap-based Priority Queue
class MinHeapPriorityQueue {
    constructor() {
        this.heap = [];
    }

    insert(element) {
        this.heap.push(element);
        this._bubbleUp(this.heap.length - 1);
    }

    extractMin() {
        if (this.isEmpty()) {
            throw new Error("Priority queue is empty");
        }
        const min = this.heap[0];
        const last = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this._sinkDown(0);
        }
        return min;
    }

    peekMin() {
        if (this.isEmpty()) {
            throw new Error("Priority queue is empty");
        }
        return this.heap[0];
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    _bubbleUp(index) {
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            if (this.heap[index] >= this.heap[parentIndex]) break;
            [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
            index = parentIndex;
        }
    }

    _sinkDown(index) {
        const length = this.heap.length;
        while (true) {
            let left = 2 * index + 1;
            let right = 2 * index + 2;
            let smallest = index;
            if (left < length && this.heap[left] < this.heap[smallest]) {
                smallest = left;
            }
            if (right < length && this.heap[right] < this.heap[smallest]) {
                smallest = right;
            }
            if (smallest === index) break;
            [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
            index = smallest;
        }
    }
}

// Ordered Array-based Priority Queue
class OrderedArrayPriorityQueue {
    constructor() {
        this.array = [];
    }

    insert(element) {
        // Insert in sorted order (assuming elements are comparable)
        let i = 0;
        while (i < this.array.length && this.array[i] <= element) {
            i++;
        }
        this.array.splice(i, 0, element);
    }

    extractMin() {
        if (this.isEmpty()) {
            throw new Error("Priority queue is empty");
        }
        return this.array.shift();
    }

    peekMin() {
        if (this.isEmpty()) {
            throw new Error("Priority queue is empty");
        }
        return this.array[0];
    }

    isEmpty() {
        return this.array.length === 0;
    }
}

module.exports = {
    ArrayQueue,
    LinkedListQueue,
    MinHeapPriorityQueue,
    OrderedArrayPriorityQueue
};
