import React, { useState } from "react";
import axios from "axios";

const API_BASE =
  (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_BASE) ||
  process.env.REACT_APP_API_BASE ||
  "http://localhost:5000";

export default function DonorRegistration() {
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
    dob: "",
    lastDonated: "",
    address: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      setSuccess(false);

      const formData = {
        ...form,
        dob: form.dob ? new Date(form.dob).toISOString() : null,
        lastDonated: form.lastDonated ? new Date(form.lastDonated).toISOString() : null,
      };

      await axios.post(`${API_BASE}/api/donors`, formData);
      setSuccess(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        bloodGroup: "",
        city: "",
        state: "",
        dob: "",
        lastDonated: "",
        address: "",
      });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "Inter, Arial, sans-serif", padding: 20 }}>
      <div style={{ background: "#fff", padding: 24, borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        <h1 style={{ marginTop: 0, color: "#ef4444", textAlign: "center" }}>🩸 Donor Registration</h1>
        <p style={{ textAlign: "center", color: "#666", marginBottom: 24 }}>
          Register to become a blood donor and save lives
        </p>

        {success && (
          <div style={{ background: "#d1fae5", color: "#065f46", padding: 12, borderRadius: 8, marginBottom: 16 }}>
            ✅ Registration successful! Thank you for your willingness to donate.
          </div>
        )}

        {error && (
          <div style={{ background: "#fee2e2", color: "#991b1b", padding: 12, borderRadius: 8, marginBottom: 16 }}>
            ❌ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Full Name *</label>
            <input
              required
              placeholder="Enter your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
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
              onChange={(e) => setForm({ ...form, email: e.target.value })}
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
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Blood Group *</label>
            <select
              required
              value={form.bloodGroup}
              onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
            >
              <option value="">-- Select Blood Group --</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>O+</option>
              <option>O-</option>
              <option>AB+</option>
              <option>AB-</option>
            </select>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>City *</label>
              <input
                required
                placeholder="City"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>State *</label>
              <input
                required
                placeholder="State"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Address</label>
            <textarea
              placeholder="Full address (optional)"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd", minHeight: 80 }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Date of Birth *</label>
            <input
              required
              type="date"
              value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Last Donation Date</label>
            <input
              type="date"
              value={form.lastDonated}
              onChange={(e) => setForm({ ...form, lastDonated: e.target.value })}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
            />
            <small style={{ color: "#666", fontSize: 12 }}>Leave empty if you haven't donated before</small>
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
            {loading ? "Registering..." : "Register as Donor"}
          </button>
        </form>
      </div>
    </div>
  );
}

