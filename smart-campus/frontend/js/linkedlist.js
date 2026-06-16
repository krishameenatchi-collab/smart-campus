class LLNode {
  constructor(data) { this.data = data; this.next = null; }
}

class LinkedList {
  constructor() { this.head = null; this.length = 0; }

  insertAtHead(data) {
    const node = new LLNode(data);
    node.next = this.head;
    this.head = node;
    this.length++;
  }

  insertAtTail(data) {
    const node = new LLNode(data);
    if (!this.head) { this.head = node; }
    else {
      let current = this.head;
      while (current.next) current = current.next;
      current.next = node;
    }
    this.length++;
  }

  delete(data) {
    if (!this.head) return;
    if (this.head.data === data) { this.head = this.head.next; this.length--; return; }
    let current = this.head;
    while (current.next) {
      if (current.next.data === data) { current.next = current.next.next; this.length--; return; }
      current = current.next;
    }
  }

  toArray() {
    const arr = [];
    let current = this.head;
    while (current) { arr.push(current.data); current = current.next; }
    return arr;
  }

  size() { return this.length; }
}
