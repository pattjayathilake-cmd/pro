import { useEffect, useState } from 'react';
import { getItems } from './api';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';

function App() {
  const [items, setItems] = useState([]);
  
  const fetchItems = async () => {
    try {
      const res = await getItems();
      console.log('Items fetched:', res.data); // Debug: see what you get
      setItems(res.data); // FIXED: Now res.data should be the array of items
    } catch (error) {
      console.error('Error fetching items:', error);
      setItems([]);
    }
  };
  
  useEffect(() => {
    fetchItems();
  }, []);
  
  return (
    <div style={{ maxWidth: '700px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Practice Lab Test — MERN Item Manager</h1>
      <h1>Item Manager</h1>
      <ItemForm onItemAdded={fetchItems} />
      <ItemList items={items} onRefresh={fetchItems} />
    </div>
  );
}

export default App;