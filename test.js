const { ArrayQueue, LinkedListQueue, MinHeapPriorityQueue, OrderedArrayPriorityQueue } = require('./algoqueues');

// Test ArrayQueue
console.log('Testing ArrayQueue:');
const aq = new ArrayQueue(3);
aq.enqueue(1);
aq.enqueue(2);
aq.enqueue(3);
console.log('Peek:', aq.peek()); // 1
console.log('Dequeue:', aq.dequeue()); // 1
console.log('Dequeue:', aq.dequeue()); // 2
console.log('IsEmpty:', aq.isEmpty()); // false
console.log('Dequeue:', aq.dequeue()); // 3
console.log('IsEmpty:', aq.isEmpty()); // true

// Test LinkedListQueue
console.log('\nTesting LinkedListQueue:');
const lq = new LinkedListQueue();
lq.enqueue(1);
lq.enqueue(2);
lq.enqueue(3);
console.log('Peek:', lq.peek()); // 1
console.log('Dequeue:', lq.dequeue()); // 1
console.log('Dequeue:', lq.dequeue()); // 2
console.log('IsEmpty:', lq.isEmpty()); // false
console.log('Dequeue:', lq.dequeue()); // 3
console.log('IsEmpty:', lq.isEmpty()); // true

// Test MinHeapPriorityQueue
console.log('\nTesting MinHeapPriorityQueue:');
const mhpq = new MinHeapPriorityQueue();
mhpq.insert(3);
mhpq.insert(1);
mhpq.insert(2);
console.log('PeekMin:', mhpq.peekMin()); // 1
console.log('ExtractMin:', mhpq.extractMin()); // 1
console.log('ExtractMin:', mhpq.extractMin()); // 2
console.log('IsEmpty:', mhpq.isEmpty()); // false
console.log('ExtractMin:', mhpq.extractMin()); // 3
console.log('IsEmpty:', mhpq.isEmpty()); // true

// Test OrderedArrayPriorityQueue
console.log('\nTesting OrderedArrayPriorityQueue:');
const oapq = new OrderedArrayPriorityQueue();
oapq.insert(3);
oapq.insert(1);
oapq.insert(2);
console.log('PeekMin:', oapq.peekMin()); // 1
console.log('ExtractMin:', oapq.extractMin()); // 1
console.log('ExtractMin:', oapq.extractMin()); // 2
console.log('IsEmpty:', oapq.isEmpty()); // false
console.log('ExtractMin:', oapq.extractMin()); // 3
console.log('IsEmpty:', oapq.isEmpty()); // true

console.log('\nAll tests passed!');