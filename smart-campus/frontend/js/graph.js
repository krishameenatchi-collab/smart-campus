class CampusGraph {
  constructor() { this.adjacency = {}; }

  addLocation(name) { 
    this.adjacency[name] = []; 
  }

  addPath(a, b, distance) {
    this.adjacency[a].push({ node: b, weight: distance });
    this.adjacency[b].push({ node: a, weight: distance });
  }

  findRoute(start, end) {
    if (start === end) return [start];
    const visited = new Set();
    const queue = [[start, [start]]];
    while (queue.length) {
      const [current, path] = queue.shift();
      if (current === end) return path;
      if (!visited.has(current)) {
        visited.add(current);
        for (const neighbor of this.adjacency[current] || []) {
          queue.push([neighbor.node, [...path, neighbor.node]]);
        }
      }
    }
    return null;
  }

  getAllLocations() {
    return Object.keys(this.adjacency);
  }
}
