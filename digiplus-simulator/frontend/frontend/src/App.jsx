import { useEffect, useState } from 'react';
import NetworkGraph from './components/NetworkGraph';
import './index.css';

function App() {
  const [state, setState] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      fetch('http://localhost:5000/api/simulate', { method: 'POST' });
      fetch('http://localhost:5000/api/state')
        .then(res => res.json())
        .then(setState);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="header">DigiPlus Network Traffic Simulator</div>

      <div className="container">
        {state ? (
          <>
            <NetworkGraph data={state} />

            <div className="card">
              <h2>Network Stats</h2>
              {state?.stats ? (
                <>
                  <p><strong>Step:</strong> {state.stats.step}</p>
                  <p><strong>Delivered Packets:</strong> {state.stats.deliveredCount}</p>
                  <p><strong>Average Delivery Time:</strong> {state.stats.averageDeliverySteps}</p>
                  <h3>Delivered Packet Details:</h3>

                  {state.stats.deliveredPackets?.length > 0 ? (
                    <ul>
                      {state.stats.deliveredPackets.map(packet => (
                        <li key={packet.id}>
                          <strong>ID:</strong> {packet.id} | <strong>From:</strong> {packet.source} → <strong>{packet.destination}</strong> | 
                          <strong> Path:</strong> {packet.fullPath.join(' → ')} | <strong>Steps:</strong> {packet.deliveryTime}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No delivered packets yet.</p>
                  )}
                </>
              ) : (
                <p>Stats not available.</p>
              )}
            </div>
          </>
        ) : (
          <div className="loader">Loading network...</div>
        )}
      </div>

      <div className="footer">© 2025 DigiPlus T · Network Simulation Test</div>
    </>
  );
}

export default App;
