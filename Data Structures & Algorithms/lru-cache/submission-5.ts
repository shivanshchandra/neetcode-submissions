class Node {
    key: number;
    val: number;
    prev: Node | null;
    next: Node | null;

    /**
     * @param {number} key
     * @param {number} val
     */
    constructor(key: number, val: number) {
        this.key = key;
        this.val = val;
        this.prev = null;
        this.next = null;
    }
}

class LRUCache {
    private cap: number;
    private cache: Map<number, Node>;
    private left: Node;
    private right: Node;

    /**
     * @param {number} capacity
     */
    constructor(capacity: number) {
        this.cap = capacity;
        this.cache = new Map();
        this.left = new Node(0, 0);
        this.right = new Node(0, 0);
        this.left.next = this.right;
        this.right.prev = this.left;
    }

    /**
     * @param {Node} node
     */
    remove(node: Node): void {
        const prev = node.prev!;
        const nxt = node.next!;
        prev.next = nxt;
        nxt.prev = prev;
    }

    /**
     * @param {Node} node
     */
    insert(node: Node): void {
        const prev = this.right.prev!;
        prev.next = node;
        node.prev = prev;
        node.next = this.right;
        this.right.prev = node;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key: number): number {
        if (this.cache.has(key)) {
            const node = this.cache.get(key)!;
            this.remove(node);
            this.insert(node);
            return node.val;
        }
        return -1;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key: number, value: number): void {
        if (this.cache.has(key)) {
            this.remove(this.cache.get(key)!);
        }
        const newNode = new Node(key, value);
        this.cache.set(key, newNode);
        this.insert(newNode);

        if (this.cache.size > this.cap) {
            const lru = this.left.next!;
            this.remove(lru);
            this.cache.delete(lru.key);
        }
    }
}