import { useState } from 'react';
import axios from 'axios';

export default function Login({ onLogin }) {
  const [username, setU] = useState('');
  const [password, setP] = useState('');

  const login = async () => {
    try {
      const res = await axios.post('http://localhost:8080/users/login', { username, password });
      onLogin(res.data.token);
    } catch {
      alert('Invalid username/password');
    }
  };

  return (
    <div>
      <input placeholder="Username" onChange={e => setU(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e => setP(e.target.value)} />
      <button onClick={login}>Login</button>
    </div>
  );
}