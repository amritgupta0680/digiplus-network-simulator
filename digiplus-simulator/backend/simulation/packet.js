class Packet {
  constructor(id, source, destination) {
    this.id = id;
    this.source = source;
    this.destination = destination;
    this.current = source;
    this.path = [];      // current movement queue
    this.fullPath = [];  // stores original full path
  }
}

export default Packet;
