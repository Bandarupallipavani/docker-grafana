import { useEffect, useState } from "react";

// Built at image build time (see Dockerfile / docker-compose build args)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const fetchItems = async () => {
    try {
      const res = await fetch(`${API_URL}/api/items`);
      const data = await res.json();
      setItems(data);
    } catch (err) {
      setError("Could not reach backend at " + API_URL);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await fetch(`${API_URL}/api/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    setName("");
    fetchItems();
  };

  const removeItem = async (id) => {
    await fetch(`${API_URL}/api/items/${id}`, { method: "DELETE" });
    fetchItems();
  };

  return (
    <div style={{ maxWidth: 480, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Sample DevOps App</h1>
      <p style={{ color: "#666" }}>API: {API_URL}</p>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={addItem} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New task"
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" style={{ padding: "8px 16px" }}>
          Add
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item) => (
          <li
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "8px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            {item.name}
            <button onClick={() => removeItem(item.id)} style={{ cursor: "pointer" }}>
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
