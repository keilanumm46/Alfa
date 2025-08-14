import React from "react";
import { Dashboard } from "./pages/Dashboard";

function App() {
  return (
    <div style={{ 
      background: 'linear-gradient(to right, #1e3c72, #2a5298)',
      height: '100vh',
      width: '100vw',
    }}>
      <Dashboard />
    </div>
  );
}

export default App;
