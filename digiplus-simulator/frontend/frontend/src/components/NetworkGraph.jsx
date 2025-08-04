import ReactFlow, { Background, Controls } from 'reactflow';
import 'reactflow/dist/style.css';

export default function NetworkGraph({ data }) {
  const { nodes, links, queues } = data;

  const flowNodes = nodes.map((node, index) => ({
    id: node,
    data: { label: `${node}\nQueue: ${queues[node]?.length || 0}` },
    position: { x: 200 * index, y: 100 },
    style: { padding: 10, background: '#e7f3ff', border: '1px solid #007acc', borderRadius: 6 }
  }));

  const edges = links.map(link => ({
    id: `${link.from}-${link.to}`,
    source: link.from,
    target: link.to,
    label: `Load: ${link.load}/${link.capacity}`,
    animated: link.load > 0,
    style: { stroke: link.load >= link.capacity ? 'red' : 'green', strokeWidth: 2 },
    labelStyle: { fontSize: 12, fill: '#333' },
  }));

  return (
    <div className="card" style={{ height: '500px' }}>
      <h2>Network Graph</h2>
      <ReactFlow nodes={flowNodes} edges={edges} fitView>
        <Background gap={12} size={1} />
        <Controls />
      </ReactFlow>
    </div>
  );
}
