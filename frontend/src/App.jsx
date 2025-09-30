// src/App.jsx
import { useState } from 'react';
import AppRoutes from './routes/AppRoutes';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div>
      <AppRoutes />
    </div>
    
  );
}

export default App;