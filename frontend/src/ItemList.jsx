import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ItemList({ token }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/items').then(res => setItems(res.data));
  }, []);

  const addToCart = async (id) => {
    await axios.post('http://localhost:8080/carts', { item_id: id }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert('Added to cart');
  };

  const viewCart = async () => {
    const res = await axios.get('http://localhost:8080/carts', {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert(JSON.stringify(res.data));
  };

  const viewOrders = async () => {
    const res = await axios.get('http://localhost:8080/orders', {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert(JSON.stringify(res.data));
  };

  const checkout = async () => {
    await axios.post('http://localhost:8080/orders', {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert("Order successful!");
  };

  return (
    <div>
      <h2>Items</h2>
      <button onClick={checkout}>Checkout</button>
      <button onClick={viewCart}>Cart</button>
      <button onClick={viewOrders}>Order History</button>
      {items.map(i => <div key={i.id} onClick={() => addToCart(i.id)}>{i.name}</div>)}
    </div>
  );
}