import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:8000/api/expenses/";
const CATEGORIES = ["Food", "Transport", "Shopping", "Bills", "Other"];

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ title: "", amount: "", category: "Food" });

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    const res = await axios.get(API);
    setExpenses(res.data);
  };

  const addExpense = async () => {
    if (!form.title || !form.amount) return;
    await axios.post(API, form);
    setForm({ title: "", amount: "", category: "Food" });
    fetchExpenses();
  };

  const deleteExpense = async (id) => {
    await axios.delete(`${API}${id}/`);
    fetchExpenses();
  };

  const total = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif", padding: "0 20px" }}>
      <h1>💸 Expense Tracker</h1>

      <div style={{ background: "#f5f5f5", padding: 20, borderRadius: 8, marginBottom: 24 }}>
        <h2 style={{ marginTop: 0 }}>Add Expense</h2>
        <input
          placeholder="Title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          style={inputStyle}
        />
        <input
          placeholder="Amount"
          type="number"
          value={form.amount}
          onChange={e => setForm({ ...form, amount: e.target.value })}
          style={inputStyle}
        />
        <select
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
          style={inputStyle}
        >
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <button onClick={addExpense} style={btnStyle}>Add</button>
      </div>

      <h2>Total: ${total.toFixed(2)}</h2>

      {expenses.map(e => (
        <div key={e.id} style={cardStyle}>
          <div>
            <strong>{e.title}</strong>
            <span style={{ marginLeft: 8, color: "#888", fontSize: 13 }}>{e.category}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ color: "#e74c3c", fontWeight: "bold" }}>${e.amount}</span>
            <button onClick={() => deleteExpense(e.id)} style={deleteBtnStyle}>✕</button>
          </div>
        </div>
      ))}

      {expenses.length === 0 && <p style={{ color: "#aaa" }}>No expenses yet.</p>}
    </div>
  );
}

const inputStyle = { display: "block", width: "100%", padding: 8, marginBottom: 10, borderRadius: 4, border: "1px solid #ddd", boxSizing: "border-box" };
const btnStyle = { background: "#3498db", color: "white", border: "none", padding: "10px 20px", borderRadius: 4, cursor: "pointer", width: "100%" };
const cardStyle = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", border: "1px solid #eee", borderRadius: 6, marginBottom: 8 };
const deleteBtnStyle = { background: "#e74c3c", color: "white", border: "none", borderRadius: 4, padding: "4px 8px", cursor: "pointer" };