import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_BASE)
  || process.env.REACT_APP_API_BASE
  || "http://localhost:5000";

export default function NGOPortal() {
  const [ngos, setNGOs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userCity, setUserCity] = useState("");
  const [userState, setUserState] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    // Try to get user location from browser
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          // You could use reverse geocoding API here, but for now we'll use manual input
        },
        () => {
          // User denied or error getting location
        }
      );
    }
  }, []);

  // Load all NGOs once on page load so the portal always shows something
  useEffect(() => {
    async function loadAllNGOs() {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get(`${API_BASE}/api/ngos`);
        setNGOs(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Could not load NGOs. Is the backend running?");
      } finally {
        setLoading(false);
      }
    }

    loadAllNGOs();
  }, []);

  async function searchNGOs() {
    setHasSearched(true);

    try {
      setLoading(true);
      setError("");

      // If no filters provided, show all NGOs
      let res;
      if (!userCity && !userState) {
        res = await axios.get(`${API_BASE}/api/ngos`);
      } else {
        const params = {};
        if (userCity) params.city = userCity;
        if (userState) params.state = userState;
        res = await axios.get(`${API_BASE}/api/ngos/region`, { params });
      }

      setNGOs(res.data || []);
      if (res.data.length === 0) {
        setError("No NGOs/Blood Banks found for the selected filters. Try a different city or state.");
      }
    } catch (err) {
      console.error(err);
      setError("Could not load NGOs. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // Auto-search if both city and state are provided
    if (userCity && userState) {
      const timer = setTimeout(() => {
        searchNGOs();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [userCity, userState]);

  return (
    <div style={{ maxWidth: 1200, margin: "40px auto", fontFamily: "Inter, Arial, sans-serif", padding: 20 }}>
      <div style={{ background: "#fff", padding: 24, borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.1)", marginBottom: 24 }}>
        <h1 style={{ marginTop: 0, color: "#ef4444", textAlign: "center" }}>🏥 NGO & Blood Bank Portal</h1>
        <p style={{ textAlign: "center", color: "#666", marginBottom: 24 }}>
          Find well-known NGOs and Blood Banks in your region
        </p>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>City</label>
            <input
              placeholder="Enter your city"
              value={userCity}
              onChange={e => setUserCity(e.target.value)}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>State</label>
            <input
              placeholder="Enter your state"
              value={userState}
              onChange={e => setUserState(e.target.value)}
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ddd" }}
            />
          </div>
        </div>
        
        <button
          onClick={searchNGOs}
          disabled={loading}
          style={{
            width: "100%",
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
          {loading ? "Searching..." : "Search NGOs & Blood Banks"}
        </button>
        
        {error && (
          <div style={{ background: "#fee2e2", color: "#991b1b", padding: 12, borderRadius: 8, marginTop: 16 }}>
            {error}
          </div>
        )}
      </div>

      {ngos.length > 0 && (
        <div style={{ display: "grid", gap: 16 }}>
          {ngos.map(ngo => (
            <div
              key={ngo._id}
              style={{
                background: "#fff",
                padding: 20,
                borderRadius: 12,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                borderLeft: "4px solid #ef4444",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                <div>
                  <h3 style={{ margin: 0, color: "#1f2937" }}>{ngo.name}</h3>
                  <span
                    style={{
                      display: "inline-block",
                      background: ngo.type === "Blood Bank" ? "#fee2e2" : ngo.type === "Hospital" ? "#dbeafe" : "#d1fae5",
                      color: ngo.type === "Blood Bank" ? "#991b1b" : ngo.type === "Hospital" ? "#1e40af" : "#065f46",
                      padding: "4px 12px",
                      borderRadius: 12,
                      fontSize: 12,
                      fontWeight: 600,
                      marginTop: 8,
                    }}
                  >
                    {ngo.type}
                  </span>
                  {ngo.isVerified && (
                    <span style={{ marginLeft: 8, color: "#059669", fontSize: 14 }}>✓ Verified</span>
                  )}
                </div>
              </div>
              
              {ngo.description && (
                <p style={{ color: "#666", marginBottom: 12 }}>{ngo.description}</p>
              )}
              
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginTop: 16 }}>
                <div>
                  <strong style={{ color: "#666", fontSize: 12 }}>📍 Location</strong>
                  <p style={{ margin: "4px 0 0 0", color: "#1f2937" }}>
                    {ngo.address}, {ngo.city}, {ngo.state}
                    {ngo.pincode && ` - ${ngo.pincode}`}
                  </p>
                </div>
                <div>
                  <strong style={{ color: "#666", fontSize: 12 }}>📞 Contact</strong>
                  <p style={{ margin: "4px 0 0 0", color: "#1f2937" }}>
                    {ngo.phone}
                  </p>
                  <p style={{ margin: "4px 0 0 0", color: "#1f2937" }}>
                    {ngo.email}
                  </p>
                </div>
                {ngo.website && (
                  <div>
                    <strong style={{ color: "#666", fontSize: 12 }}>🌐 Website</strong>
                    <p style={{ margin: "4px 0 0 0" }}>
                      <a href={ngo.website} target="_blank" rel="noopener noreferrer" style={{ color: "#ef4444" }}>
                        Visit Website
                      </a>
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {ngos.length === 0 && !loading && !error && hasSearched && (
        <div style={{ marginTop: 16, background: "#f9fafb", padding: 16, borderRadius: 8, color: "#4b5563" }}>
          No NGOs or blood banks found for the current filters.
        </div>
      )}
    </div>
  );
}

