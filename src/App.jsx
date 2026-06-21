import React from 'react';
import { useWifi, WifiScanner, WifiStatus } from 'react-wifi-manager';

function App() {
  const wifi = useWifi({ autoScan: false });

  return (
    <div style={{ padding: '20px' }}>
      <h1>WiFi Manager</h1>
      <WifiStatus
        network={wifi.currentNetwork}
        serverOnline={wifi.serverOnline}
        onDisconnect={wifi.disconnect}
        disconnecting={wifi.disconnecting}
      />
      <button onClick={wifi.scan} disabled={wifi.scanning}>
        {wifi.scanning ? 'Scan en cours...' : 'Scanner les réseaux'}
      </button>
      <WifiScanner
        networks={wifi.networks}
        scanning={wifi.scanning}
        connecting={wifi.connecting}
        currentNetwork={wifi.currentNetwork}
        onScan={wifi.scan}
        onConnect={wifi.connect}
        error={wifi.error}
      />
    </div>
  );
}

export default App;
