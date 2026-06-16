class Queue {
  constructor() { this.items = []; }
  enqueue(item) { this.items.push(item); }
  dequeue()     { return this.items.shift(); }
  peek()        { return this.items[0]; }
  isEmpty()     { return this.items.length === 0; }
  size()        { return this.items.length; }
  getAll()      { return [...this.items]; }
}

class PriorityQueue {
  constructor() { this.items = []; }

  enqueue(item, priority) {
    const entry = { item, priority };
    const i = this.items.findIndex(e => e.priority > priority);
    if (i === -1) this.items.push(entry);
    else this.items.splice(i, 0, entry);
  }

  dequeue()  { return this.items.shift()?.item; }
  peek()     { return this.items[0]?.item; }
  isEmpty()  { return this.items.length === 0; }
  size()     { return this.items.length; }
  getAll()   { return this.items.map(e => ({ ...e })); }
}
