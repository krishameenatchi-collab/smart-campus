const express = require('express');
const router  = express.Router();
const data    = require('../data/campus.json');

// Simple BFS
function bfs(graph, start, end) {
  if (start === end) return [start];
  const visited = new Set();
  const queue   = [[start, [start]]];
  while (queue.length) {
    const [current, path] = queue.shift();
    if (current === end) return path;
    if (!visited.has(current)) {
      visited.add(current);
      (graph[current] || []).forEach(n => queue.push([n, [...path, n]]));
    }
  }
  return null;
}

// Build graph from campus.json
function buildGraph() {
  const graph = {};
  data.locations.forEach(l => graph[l.name] = []);
  data.paths.forEach(p => {
    graph[p.from].push(p.to);
    graph[p.to].push(p.from);
  });
  return graph;
}

router.get('/route', (req, res) => {
  const { from, to } = req.query;
  if (!from || !to) return res.status(400).json({ error: 'from and to are required' });
  const graph = buildGraph();
  const path  = bfs(graph, from, to);
  res.json({ path: path || [], found: !!path, stops: path ? path.length : 0 });
});

router.get('/locations', (req, res) => {
  res.json(data.locations);
});

module.exports = router;
