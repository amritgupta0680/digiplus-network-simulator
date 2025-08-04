import Packet from './packet.js';
import { findShortestPath } from './routing.js';

const nodes = ['A', 'B', 'C', 'D', 'E'];
const links = [
  { from: 'A', to: 'B', capacity: 3, load: 0 },
  { from: 'A', to: 'C', capacity: 2, load: 0 },
  { from: 'B', to: 'D', capacity: 2, load: 0 },
  { from: 'C', to: 'D', capacity: 1, load: 0 },
  { from: 'D', to: 'E', capacity: 3, load: 0 },
];

let queues = {};
let packets = [];
let deliveredPackets = [];
let packetId = 0;
let step = 0;

function initNetwork() {
  nodes.forEach(node => (queues[node] = []));
  packets = [];
  deliveredPackets = [];
  packetId = 0;
  step = 0;
}

function generatePacket() {
  const packet = new Packet(packetId++, 'A', 'E');
  const route = findShortestPath(packet.source, packet.destination, nodes, links);
  packet.path = [...route];
  packet.fullPath = [...route];
  packet.createdAtStep = step;
  queues['A'].push(packet);
  packets.push(packet);
}

function simulateStep() {
  step++; // increment global step count
  links.forEach(link => (link.load = 0));

  generatePacket();

  for (const node of nodes) {
    const queue = queues[node];
    queues[node] = [];

    for (const packet of queue) {
      if (packet.path.length === 0) continue;

      const next = packet.path.shift();
      const link = links.find(l => l.from === packet.current && l.to === next);

      if (link && link.load < link.capacity) {
        link.load++;
        packet.current = next;

        if (next === packet.destination) {
          packet.deliveredAtStep = step;
          deliveredPackets.push(packet);
        } else {
          queues[next].push(packet);
        }
      } else {
        queues[node].push(packet);
        packet.path.unshift(next);
      }
    }
  }
}

function getNetworkState() {
  const activePackets = packets.filter(p => p.current !== p.destination);

  const avgDeliveryTime =
    deliveredPackets.length > 0
      ? deliveredPackets.reduce((sum, p) => sum + (p.deliveredAtStep - p.createdAtStep), 0) /
        deliveredPackets.length
      : 0;

  return {
    nodes,
    links,
    queues,
    packets: activePackets.map(p => ({
      id: p.id,
      source: p.source,
      destination: p.destination,
      current: p.current,
      path: [...p.path],
      fullPath: [...p.fullPath],
    })),
    stats: {
      step,
      deliveredCount: deliveredPackets.length,
      averageDeliverySteps: avgDeliveryTime.toFixed(2)
    }
  };
}

export { initNetwork, simulateStep, getNetworkState };
export default { initNetwork, simulateStep, getNetworkState };
