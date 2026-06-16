class HashTable {
  constructor(size = 50) {
    this.table = new Array(size);
    this.size = size;
  }

  hash(key) {
    return [...key].reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % this.size;
  }

  set(key, value) {
    const i = this.hash(key);
    if (!this.table[i]) this.table[i] = [];
    const existing = this.table[i].find(([k]) => k === key);
    if (existing) existing[1] = value;
    else this.table[i].push([key, value]);
  }

  get(key) {
    const bucket = this.table[this.hash(key)] || [];
    return (bucket.find(([k]) => k === key) || [])[1];
  }

  delete(key) {
    const i = this.hash(key);
    if (this.table[i])
      this.table[i] = this.table[i].filter(([k]) => k !== key);
  }

  has(key) { return this.get(key) !== undefined; }
}
