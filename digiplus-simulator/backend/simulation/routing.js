function findShortestPath(start, end, nodes, links) {
  const graph = {};
  nodes.forEach(n => (graph[n] = []));
  links.forEach(l => graph[l.from].push(l.to));

  const queue = [[start]];
  const visited = new Set();

  while (queue.length) {
    const path = queue.shift();
    const node = path[path.length - 1];

    if (node === end) return path.slice(1);
    if (visited.has(node)) continue;

    visited.add(node);
    for (const neighbor of graph[node]) {
      queue.push([...path, neighbor]);
    }
  }
  return [];
}

export { findShortestPath };
