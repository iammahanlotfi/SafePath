
/* =========================================
   1. Analyze Strongly Connected Components
   Using Iterative Kosaraju Algorithm
========================================= */

export function analyzeGraphConnectivity(graph) {
  const adjacency = graph.adjacencyList;
  const reverseAdjacency = new Map();

  /* =========================================
     2. Build Reverse Adjacency List
  ========================================= */

  for (const nodeId of graph.vertices.keys()) {
    reverseAdjacency.set(nodeId, []);
  }

  for (const [from, edges] of adjacency) {
    for (const edge of edges) {
      if (!reverseAdjacency.has(edge.to)) continue;

      reverseAdjacency.get(edge.to).push(from);
    }
  }

  /* =========================================
     3. First DFS: Finishing Order
     Iterative Implementation
  ========================================= */

  const visited = new Set();
  const finishingOrder = [];

  for (const startNode of graph.vertices.keys()) {
    if (visited.has(startNode)) continue;

    // Mark node immediately when entering the stack
    visited.add(startNode);

    const stack = [[startNode, false]];

    while (stack.length > 0) {
      const [nodeId, exiting] = stack.pop();

      if (exiting) {
        finishingOrder.push(nodeId);
        continue;
      }

      // Add exit marker after entering the node
      stack.push([nodeId, true]);

      const edges = adjacency.get(nodeId) ?? [];

      // Reverse iteration preserves DFS neighbor order
      for (let i = edges.length - 1; i >= 0; i--) {
        const neighbor = edges[i].to;

        if (visited.has(neighbor)) continue;

        // Mark before pushing to prevent duplicate visits
        visited.add(neighbor);

        stack.push([neighbor, false]);
      }
    }
  }

  /* =========================================
     4. Second DFS: Build Components
  ========================================= */

  const componentByNode = new Map();
  const components = [];

  for (
    let i = finishingOrder.length - 1;
    i >= 0;
    i--
  ) {
    const startNode = finishingOrder[i];

    if (componentByNode.has(startNode)) continue;

    const componentId = components.length;
    const component = [];
    const stack = [startNode];

    componentByNode.set(startNode, componentId);

    while (stack.length > 0) {
      const nodeId = stack.pop();

      component.push(nodeId);

      const neighbors =
        reverseAdjacency.get(nodeId) ?? [];

      for (const neighbor of neighbors) {
        if (componentByNode.has(neighbor)) continue;

        componentByNode.set(neighbor, componentId);

        stack.push(neighbor);
      }
    }

    components.push(component);
  }

  /* =========================================
     5. Calculate Component Statistics
  ========================================= */

  const componentSizes = components.map(
    (component) => component.length
  );

  const largestComponentSize = Math.max(
    0,
    ...componentSizes
  );

  const largestComponentId = componentSizes.indexOf(
    largestComponentSize
  );

  /* =========================================
     6. Return Connectivity Analysis
  ========================================= */

  return {
    componentByNode,
    components,
    componentCount: components.length,
    componentSizes,
    largestComponentSize,
    largestComponentId,
  };
}

/* =========================================
   7. Find Directed Reachable Nodes
========================================= */

export function findReachableNodes(
  graph,
  startNodeId
) {
  if (!graph.vertices.has(startNodeId)) {
    throw new Error(
      "Starting graph node does not exist."
    );
  }

  const visited = new Set([startNodeId]);
  const queue = [startNodeId];

  let head = 0;

  while (head < queue.length) {
    const nodeId = queue[head++];

    const edges =
      graph.adjacencyList.get(nodeId) ?? [];

    for (const edge of edges) {
      if (visited.has(edge.to)) continue;

      visited.add(edge.to);
      queue.push(edge.to);
    }
  }

  return visited;
}
