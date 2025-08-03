import React, { useState } from 'react';
import Login from './Login';
import ItemList from './ItemList';

function App() {
  const [token, setToken] = useState(null);
  return token ? <ItemList token={token} /> : <Login onLogin={setToken} />;
}

export default App;