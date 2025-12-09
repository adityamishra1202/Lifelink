import React, { useState } from "react";
import axios from "axios";

const API_BASE = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_BASE)
  || process.env.REACT_APP_API_BASE
  || "http://localhost:5000";

export default function ReceiverRegistration() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    bloodGroup: "",
    city: "",
    state: "",
    address: "",
    urgency: "Medium",
    unitsRequired: 1,
    hospitalName: "",
    patientName: "",
    relation: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      setSuccess(false);
      
      await axios.post(`${API_BASE}/api/receivers`, form);
      setSuccess(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        bloodGroup: "",
        city: "",
        state: "",
        address: "",
        urgency: "Medium",
        unitsRequired: 1,
        hospitalName: "",
        patientName: "",
        relation: "",
      });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || "Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "Inter, Arial, sans-serif", padding: 20 }}>
      <div style={{ background: "#fff", padding: 24, borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        <h1 style={{ marginTop: 0, color: "#ef4444", textAlign: "center" }}>🩸 Blood Request</h1>
        <p style={{ textAlign: "center", color: "#666", marginBottom: 24 }}>
          Request blood for yourself or a loved one
        </p>
        
        {success && (
          <div style={{ background: "#d1fae5", color: "#065f46", padding: 12, borderRadius: 8, marginBottom: 16 }}>
            ✅ Request submitted successfully! We will contact you soon.
          </div>
        )}
        
        {error && (
          <div style={{ background: "#fee2e2", color: "#991b1b", padding: 12, borderRadius: 8, marginBottom: 16 }}>
            ❌ {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Your Name *</label>
            <input
              required
              placeholder="Enter your name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
            />
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Email *</label>
            <input
              required
              type="email"
              placeholder="your.email@example.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
            />
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Phone Number *</label>
            <input
              required
              type="tel"
              placeholder="+91 9876543210"
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
            />
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Required Blood Group *</label>
            <select
              required
              value={form.bloodGroup}
              onChange={e => setForm({ ...form, bloodGroup: e.target.value })}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
            >
              <option value="">-- Select Blood Group --</option>
              <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
              <option>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
            </select>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>City *</label>
              <input
                required
                placeholder="City"
                value={form.city}
                onChange={e => setForm({ ...form, city: e.target.value })}
                style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>State *</label>
              <input
                required
                placeholder="State"
                value={form.state}
                onChange={e => setForm({ ...form, state: e.target.value })}
                style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
              />
            </div>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Address</label>
            <textarea
              placeholder="Full address (optional)"
              value={form.address}
              onChange={e => setForm({ ...form, address: e.target.value })}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd", minHeight: 80 }}
            />
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Urgency *</label>
              <select
                required
                value={form.urgency}
                onChange={e => setForm({ ...form, urgency: e.target.value })}
                style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Units Required *</label>
              <input
                required
                type="number"
                min="1"
                value={form.unitsRequired}
                onChange={e => setForm({ ...form, unitsRequired: parseInt(e.target.value) || 1 })}
                style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
              />
            </div>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Hospital Name</label>
            <input
              placeholder="Hospital where treatment is taking place (optional)"
              value={form.hospitalName}
              onChange={e => setForm({ ...form, hospitalName: e.target.value })}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
            />
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Patient Name</label>
              <input
                placeholder="If different from yours"
                value={form.patientName}
                onChange={e => setForm({ ...form, patientName: e.target.value })}
                style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Relation</label>
              <input
                placeholder="Your relation to patient"
                value={form.relation}
                onChange={e => setForm({ ...form, relation: e.target.value })}
                style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
              />
            </div>
          </div>
          
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "12px 24px",
              borderRadius: 6,
              background: loading ? "#ccc" : "#ef4444",
              color: "#fff",
              border: "none",
              fontSize: 16,
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Submitting..." : "Submit Blood Request"}
          </button>
        </form>
      </div>
    </div>
  );
}

