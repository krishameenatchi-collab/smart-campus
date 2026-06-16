class AVLNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

class AVLTree {
  constructor() { this.root = null; }

  height(n) { return n ? n.height : 0; }
  balance(n) { return n ? this.height(n.left) - this.height(n.right) : 0; }

  rotateRight(y) {
    const x = y.left, T = x.right;
    x.right = y; y.left = T;
    y.height = 1 + Math.max(this.height(y.left), this.height(y.right));
    x.height = 1 + Math.max(this.height(x.left), this.height(x.right));
    return x;
  }

  rotateLeft(x) {
    const y = x.right, T = y.left;
    y.left = x; x.right = T;
    x.height = 1 + Math.max(this.height(x.left), this.height(x.right));
    y.height = 1 + Math.max(this.height(y.left), this.height(y.right));
    return y;
  }

  insert(root, key, value) {
    if (!root) return new AVLNode(key, value);
    if (key < root.key) root.left = this.insert(root.left, key, value);
    else if (key > root.key) root.right = this.insert(root.right, key, value);
    else return root;

    root.height = 1 + Math.max(this.height(root.left), this.height(root.right));
    const bf = this.balance(root);

    if (bf > 1 && key < root.left.key)  return this.rotateRight(root);
    if (bf < -1 && key > root.right.key) return this.rotateLeft(root);
    if (bf > 1 && key > root.left.key)  { root.left = this.rotateLeft(root.left); return this.rotateRight(root); }
    if (bf < -1 && key < root.right.key){ root.right = this.rotateRight(root.right); return this.rotateLeft(root); }
    return root;
  }

  add(key, value) { this.root = this.insert(this.root, key, value); }

  search(root, key) {
    if (!root) return null;
    if (root.key === key) return root.value;
    return key < root.key ? this.search(root.left, key) : this.search(root.right, key);
  }

  find(key) { return this.search(this.root, key); }

  inorder(root, result = []) {
    if (!root) return result;
    this.inorder(root.left, result);
    result.push({ key: root.key, value: root.value });
    this.inorder(root.right, result);
    return result;
  }

  getAll() { return this.inorder(this.root); }
}
