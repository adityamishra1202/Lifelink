import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_BASE)
  || process.env.REACT_APP_API_BASE
  || "http://localhost:5000";

const ADMIN_PASSWORD = "admin123";

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [activeTab, setActiveTab] = useState("matching");
  const [matches, setMatches] = useState([]);
  const [remaining, setRemaining] = useState({ donors: [], receivers: [] });
  const [allDonors, setAllDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Filters for donors tab
  const [bloodGroupFilter, setBloodGroupFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [stateFilter, setStateFilter] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [activeTab, isAuthenticated]);

  async function loadData() {
    try {
      setLoading(true);
      setError("");
      
      if (activeTab === "matching") {
        const res = await axios.get(`${API_BASE}/api/matching/pairs`);
        setMatches(res.data || []);
      } else if (activeTab === "remaining") {
        const res = await axios.get(`${API_BASE}/api/matching/remaining`);
        setRemaining(res.data || { donors: [], receivers: [] });
      } else if (activeTab === "donors") {
        const res = await axios.get(`${API_BASE}/api/donors`);
        setAllDonors(res.data || []);
      }
    } catch (err) {
      console.error(err);
      setError("Could not load data. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }

  function handlePasswordSubmit(e) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPasswordError("");
      setPassword("");
    } else {
      setPasswordError("Incorrect password. Please try again.");
      setPassword("");
    }
  }

  // Filter donors based on selected filters
  const filteredDonors = allDonors.filter(donor => {
    if (bloodGroupFilter && donor.bloodGroup !== bloodGroupFilter) return false;
    if (cityFilter && !donor.city.toLowerCase().includes(cityFilter.toLowerCase())) return false;
    if (stateFilter && !donor.state.toLowerCase().includes(stateFilter.toLowerCase())) return false;
    return true;
  });

  // Get unique values for filter dropdowns
  const uniqueBloodGroups = [...new Set(allDonors.map(d => d.bloodGroup))].sort();
  const uniqueCities = [...new Set(allDonors.map(d => d.city))].sort();
  const uniqueStates = [...new Set(allDonors.map(d => d.state))].sort();

  // Password protection screen
  if (!isAuthenticated) {
    return (
      <div style={{ maxWidth: 500, margin: "100px auto", fontFamily: "Inter, Arial, sans-serif", padding: 20 }}>
        <div style={{ background: "#fff", padding: 40, borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
          <h1 style={{ marginTop: 0, color: "#ef4444", textAlign: "center" }}>🔐 Admin Panel</h1>
          <p style={{ textAlign: "center", color: "#666", marginBottom: 24 }}>Please enter the admin password to continue</p>
          
          <form onSubmit={handlePasswordSubmit}>
            <div style={{ marginBottom: 16 }}>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                }}
                placeholder="Enter password"
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  fontSize: 16,
                  border: passwordError ? "2px solid #ef4444" : "2px solid #ddd",
                  borderRadius: 8,
                  boxSizing: "border-box",
                }}
                autoFocus
              />
              {passwordError && (
                <p style={{ color: "#ef4444", fontSize: 14, marginTop: 8 }}>{passwordError}</p>
              )}
            </div>
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "12px 24px",
                background: "#ef4444",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                fontSize: 16,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1400, margin: "40px auto", fontFamily: "Inter, Arial, sans-serif", padding: 20 }}>
      <div style={{ background: "#fff", padding: 24, borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h1 style={{ marginTop: 0, color: "#ef4444", textAlign: "center", flex: 1 }}>🔐 Admin Panel</h1>
          <button
            onClick={() => setIsAuthenticated(false)}
            style={{
              padding: "8px 16px",
              background: "#6b7280",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            Logout
          </button>
        </div>
        
        <div style={{ display: "flex", gap: 8, marginBottom: 24, borderBottom: "2px solid #eee", flexWrap: "wrap" }}>
          <button
            onClick={() => setActiveTab("matching")}
            style={{
              padding: "12px 24px",
              background: activeTab === "matching" ? "#ef4444" : "transparent",
              color: activeTab === "matching" ? "#fff" : "#666",
              border: "none",
              borderBottom: activeTab === "matching" ? "3px solid #ef4444" : "3px solid transparent",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 16,
            }}
          >
            Matching Pairs ({matches.length})
          </button>
          <button
            onClick={() => setActiveTab("remaining")}
            style={{
              padding: "12px 24px",
              background: activeTab === "remaining" ? "#ef4444" : "transparent",
              color: activeTab === "remaining" ? "#fff" : "#666",
              border: "none",
              borderBottom: activeTab === "remaining" ? "3px solid #ef4444" : "3px solid transparent",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 16,
            }}
          >
            Remaining ({remaining.donors.length + remaining.receivers.length})
          </button>
          <button
            onClick={() => setActiveTab("donors")}
            style={{
              padding: "12px 24px",
              background: activeTab === "donors" ? "#ef4444" : "transparent",
              color: activeTab === "donors" ? "#fff" : "#666",
              border: "none",
              borderBottom: activeTab === "donors" ? "3px solid #ef4444" : "3px solid transparent",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 16,
            }}
          >
            Registered Donors ({filteredDonors.length})
          </button>
        </div>

        {error && (
          <div style={{ background: "#fee2e2", color: "#991b1b", padding: 12, borderRadius: 8, marginBottom: 16 }}>
            {error}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: "center", padding: 40 }}>Loading...</div>
        ) : activeTab === "matching" ? (
          <div>
            <h2 style={{ marginTop: 0 }}>Potential Matches</h2>
            {matches.length === 0 ? (
              <div style={{ textAlign: "center", padding: 40, color: "#666" }}>
                No matching pairs found
              </div>
            ) : (
              <div style={{ display: "grid", gap: 24 }}>
                {matches.map((match, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: "#f9fafb",
                      padding: 20,
                      borderRadius: 12,
                      border: "2px solid #ef4444",
                    }}
                  >
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                      {/* Receiver Info */}
                      <div>
                        <h3 style={{ marginTop: 0, color: "#ef4444" }}>🩸 Receiver</h3>
                        <div style={{ background: "#fff", padding: 16, borderRadius: 8 }}>
                          <p><strong>Name:</strong> {match.receiver.name}</p>
                          <p><strong>Blood Group:</strong> <span style={{ color: "#ef4444", fontWeight: "bold" }}>{match.receiver.bloodGroup}</span></p>
                          <p><strong>Location:</strong> {match.receiver.city}, {match.receiver.state}</p>
                          <p><strong>Contact:</strong> {match.receiver.phone} | {match.receiver.email}</p>
                          <p><strong>Urgency:</strong> <span style={{ color: match.receiver.urgency === "Critical" ? "#dc2626" : match.receiver.urgency === "High" ? "#f59e0b" : "#059669" }}>{match.receiver.urgency}</span></p>
                          <p><strong>Units Required:</strong> {match.receiver.unitsRequired}</p>
                          {match.receiver.hospitalName && <p><strong>Hospital:</strong> {match.receiver.hospitalName}</p>}
                          {match.receiver.patientName && <p><strong>Patient:</strong> {match.receiver.patientName}</p>}
                        </div>
                      </div>

                      {/* Matching Donors */}
                      <div>
                        <h3 style={{ marginTop: 0, color: "#059669" }}>✅ Matching Donors ({match.donors.length})</h3>
                        <div style={{ maxHeight: 400, overflowY: "auto", display: "grid", gap: 12 }}>
                          {match.donors.map((donor, dIdx) => (
                            <div
                              key={donor._id || dIdx}
                              style={{
                                background: "#fff",
                                padding: 12,
                                borderRadius: 8,
                                border: "1px solid #ddd",
                              }}
                            >
                              <p style={{ margin: "4px 0" }}><strong>{donor.name}</strong></p>
                              <p style={{ margin: "4px 0", fontSize: 14 }}>
                                <span style={{ color: "#059669", fontWeight: "bold" }}>{donor.bloodGroup}</span> | 
                                {donor.city}, {donor.state} | 
                                Age: {donor.age || "N/A"}
                              </p>
                              <p style={{ margin: "4px 0", fontSize: 12, color: "#666" }}>
                                📞 {donor.phone} | ✉️ {donor.email}
                              </p>
                              {donor.lastDonated && (
                                <p style={{ margin: "4px 0", fontSize: 12, color: "#666" }}>
                                  Last Donated: {new Date(donor.lastDonated).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeTab === "remaining" ? (
          <div>
            <h2 style={{ marginTop: 0 }}>Remaining Entries (No Matches Found)</h2>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              {/* Remaining Donors */}
              <div>
                <h3 style={{ color: "#059669" }}>Donors ({remaining.donors.length})</h3>
                <div style={{ maxHeight: 600, overflowY: "auto", display: "grid", gap: 12 }}>
                  {remaining.donors.length === 0 ? (
                    <div style={{ textAlign: "center", padding: 20, color: "#666" }}>No remaining donors</div>
                  ) : (
                    remaining.donors.map(donor => (
                      <div
                        key={donor._id}
                        style={{
                          background: "#f9fafb",
                          padding: 12,
                          borderRadius: 8,
                          border: "1px solid #ddd",
                        }}
                      >
                        <p style={{ margin: "4px 0" }}><strong>{donor.name}</strong></p>
                        <p style={{ margin: "4px 0", fontSize: 14 }}>
                          <span style={{ color: "#059669", fontWeight: "bold" }}>{donor.bloodGroup}</span> | 
                          {donor.city}, {donor.state}
                        </p>
                        <p style={{ margin: "4px 0", fontSize: 12, color: "#666" }}>
                          📞 {donor.phone} | ✉️ {donor.email}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Remaining Receivers */}
              <div>
                <h3 style={{ color: "#ef4444" }}>Receivers ({remaining.receivers.length})</h3>
                <div style={{ maxHeight: 600, overflowY: "auto", display: "grid", gap: 12 }}>
                  {remaining.receivers.length === 0 ? (
                    <div style={{ textAlign: "center", padding: 20, color: "#666" }}>No remaining receivers</div>
                  ) : (
                    remaining.receivers.map(receiver => (
                      <div
                        key={receiver._id}
                        style={{
                          background: "#fef2f2",
                          padding: 12,
                          borderRadius: 8,
                          border: "1px solid #fecaca",
                        }}
                      >
                        <p style={{ margin: "4px 0" }}><strong>{receiver.name}</strong></p>
                        <p style={{ margin: "4px 0", fontSize: 14 }}>
                          <span style={{ color: "#ef4444", fontWeight: "bold" }}>{receiver.bloodGroup}</span> | 
                          {receiver.city}, {receiver.state} | 
                          <span style={{ color: receiver.urgency === "Critical" ? "#dc2626" : "#f59e0b" }}>
                            {receiver.urgency}
                          </span>
                        </p>
                        <p style={{ margin: "4px 0", fontSize: 12, color: "#666" }}>
                          📞 {receiver.phone} | ✉️ {receiver.email}
                        </p>
                        <p style={{ margin: "4px 0", fontSize: 12, color: "#666" }}>
                          Units: {receiver.unitsRequired}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === "donors" ? (
          <div>
            <h2 style={{ marginTop: 0 }}>Registered Donors</h2>
            
            {/* Filters */}
            <div style={{ 
              background: "#f9fafb", 
              padding: 16, 
              borderRadius: 8, 
              marginBottom: 24,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 16
            }}>
              <div>
                <label style={{ display: "block", marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Blood Group</label>
                <select
                  value={bloodGroupFilter}
                  onChange={(e) => setBloodGroupFilter(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "1px solid #ddd",
                    borderRadius: 6,
                    fontSize: 14,
                  }}
                >
                  <option value="">All Blood Groups</option>
                  {uniqueBloodGroups.map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label style={{ display: "block", marginBottom: 8, fontWeight: 600, fontSize: 14 }}>City</label>
                <input
                  type="text"
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  placeholder="Filter by city"
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "1px solid #ddd",
                    borderRadius: 6,
                    fontSize: 14,
                  }}
                />
              </div>
              
              <div>
                <label style={{ display: "block", marginBottom: 8, fontWeight: 600, fontSize: 14 }}>State</label>
                <select
                  value={stateFilter}
                  onChange={(e) => setStateFilter(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "1px solid #ddd",
                    borderRadius: 6,
                    fontSize: 14,
                  }}
                >
                  <option value="">All States</option>
                  {uniqueStates.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
              
              <div style={{ display: "flex", alignItems: "flex-end" }}>
                <button
                  onClick={() => {
                    setBloodGroupFilter("");
                    setCityFilter("");
                    setStateFilter("");
                  }}
                  style={{
                    padding: "8px 16px",
                    background: "#6b7280",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontSize: 14,
                    width: "100%",
                  }}
                >
                  Clear Filters
                </button>
              </div>
            </div>

            {/* Donors List */}
            <div style={{ maxHeight: 600, overflowY: "auto", display: "grid", gap: 12 }}>
              {filteredDonors.length === 0 ? (
                <div style={{ textAlign: "center", padding: 40, color: "#666" }}>
                  {allDonors.length === 0 ? "No donors registered yet" : "No donors match the selected filters"}
                </div>
              ) : (
                filteredDonors.map(donor => (
                  <div
                    key={donor._id || donor.id}
                    style={{
                      background: "#f9fafb",
                      padding: 16,
                      borderRadius: 8,
                      border: "1px solid #ddd",
                      display: "grid",
                      gridTemplateColumns: "1fr auto",
                      gap: 16,
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <p style={{ margin: "4px 0", fontSize: 18, fontWeight: 600 }}>{donor.name}</p>
                      <p style={{ margin: "4px 0", fontSize: 14, color: "#666" }}>
                        <span style={{ color: "#059669", fontWeight: "bold", fontSize: 16 }}>{donor.bloodGroup}</span> | 
                        {donor.city}, {donor.state}
                        {donor.age && ` | Age: ${donor.age}`}
                      </p>
                      <p style={{ margin: "4px 0", fontSize: 13, color: "#666" }}>
                        📞 {donor.phone} | ✉️ {donor.email}
                      </p>
                      {donor.address && (
                        <p style={{ margin: "4px 0", fontSize: 12, color: "#999" }}>
                          📍 {donor.address}
                        </p>
                      )}
                      {donor.lastDonated && (
                        <p style={{ margin: "4px 0", fontSize: 12, color: "#999" }}>
                          Last Donated: {new Date(donor.lastDonated).toLocaleDateString()}
                        </p>
                      )}
                      <p style={{ margin: "4px 0", fontSize: 11, color: "#999" }}>
                        Registered: {new Date(donor.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
