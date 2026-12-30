export const CAPACITY = 5;

export class Engine {
  free = CAPACITY;
  active = new Map<string, number>();
  used = new Set<string>();

  reserve(id: string, n: number): boolean {
    if (this.used.has(id) || n > this.free) return false;
    this.active.set(id, n);
    this.used.add(id);
    this.free -= n;
    return true;
  }

  resize(id: string, n: number): boolean {
    const old = this.active.get(id);
    if (old === undefined || n > this.free + old) return false;
    this.free += old - n; // also returns units when shrinking
    this.active.set(id, n);
    return true;
  }

  move(a: string, b: string): boolean {
    const n = this.active.get(a);
    // used covers every active id and every retired one
    if (n === undefined || this.used.has(b)) return false;
    this.active.delete(a);
    this.active.set(b, n);
    this.used.add(b);
    return true;
  }
}
