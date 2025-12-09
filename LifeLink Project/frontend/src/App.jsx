import React, { useState } from "react";
import DonorRegistration from "./components/DonorRegistration";
import ReceiverRegistration from "./components/ReceiverRegistration";
import NGOPortal from "./components/NGOPortal";
import AdminPanel from "./components/AdminPanel";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [showDonorTooltip, setShowDonorTooltip] = useState(false);

  const navigation = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "donor", label: "Donor Registration", icon: "🩸" },
    { id: "receiver", label: "Blood Request", icon: "🆘" },
    { id: "ngo", label: "NGO Portal", icon: "🏥" },
    { id: "admin", label: "Admin Panel", icon: "🔐" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6" }}>
      <header style={{ 
        background: "#fff", 
        padding: "16px 0", 
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        marginBottom: 20
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 20px", position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h1 style={{ margin: 0, color: "#ef4444", fontSize: 28 }}>🩸 LifeLink</h1>
            <nav style={{ display: "flex", gap: 8 }}>
              {navigation.map(nav => {
                const isDonor = nav.id === "donor";
                return (
                  <button
                    key={nav.id}
                    onClick={() => setCurrentPage(nav.id)}
                    onMouseEnter={() => {
                      if (isDonor) setShowDonorTooltip(true);
                    }}
                    onMouseLeave={() => {
                      if (isDonor) setShowDonorTooltip(false);
                    }}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 6,
                      background: currentPage === nav.id ? "#ef4444" : "transparent",
                      color: currentPage === nav.id ? "#fff" : "#666",
                      border: "none",
                      cursor: "pointer",
                      fontWeight: currentPage === nav.id ? 600 : 400,
                      fontSize: 14,
                    }}
                  >
                    {nav.icon} {nav.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {showDonorTooltip && (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: "100%",
                marginTop: 8,
                maxWidth: 360,
                background: "#f9fafb",
                borderRadius: 12,
                boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
                border: "1px solid #e5e7eb",
                padding: 16,
                zIndex: 20,
              }}
            >
              <h3 style={{ margin: "0 0 8px 0", fontSize: 14, color: "#111827" }}>Blood Donation Guidelines (Summary)</h3>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: "#4b5563", lineHeight: 1.6 }}>
                <li>Be in good health, usually 18–65 years old, with normal blood pressure and hemoglobin.</li>
                <li>Wait at least 8 weeks (56 days) between whole blood donations.</li>
                <li>The process includes a short health check, the donation (about 8–10 minutes) and rest.</li>
                <li>Sleep well, eat a light meal, drink plenty of water, and avoid alcohol before donating.</li>
              </ul>
              <p style={{ margin: "8px 0 0 0", fontSize: 11, color: "#9ca3af" }}>
                Click “Donor Registration” to see the full details next to the form.
              </p>
            </div>
          )}
        </div>
      </header>

      <main>
        {currentPage === "home" && (
          <div style={{ maxWidth: 1200, margin: "40px auto", fontFamily: "Inter, Arial, sans-serif", padding: 20 }}>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <h1 style={{ fontSize: 48, color: "#ef4444", marginBottom: 16 }}>Welcome to LifeLink</h1>
              <p style={{ fontSize: 20, color: "#666", marginBottom: 40 }}>
                Connecting blood donors with those in need
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
              <div
                onClick={() => setCurrentPage("donor")}
                style={{
                  background: "#fff",
                  padding: 32,
                  borderRadius: 12,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  cursor: "pointer",
                  transition: "transform 0.2s",
                  border: "2px solid #fee2e2",
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <div style={{ fontSize: 48, marginBottom: 16 }}>🩸</div>
                <h2 style={{ marginTop: 0, color: "#1f2937" }}>Become a Donor</h2>
                <p style={{ color: "#666" }}>
                  Register as a blood donor and help save lives. Your donation can make a difference.
                </p>
                <button
                  style={{
                    marginTop: 16,
                    padding: "12px 24px",
                    borderRadius: 6,
                    background: "#ef4444",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Register Now →
                </button>
              </div>

              <div
                onClick={() => setCurrentPage("receiver")}
                style={{
                  background: "#fff",
                  padding: 32,
                  borderRadius: 12,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  cursor: "pointer",
                  transition: "transform 0.2s",
                  border: "2px solid #fecaca",
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <div style={{ fontSize: 48, marginBottom: 16 }}>🆘</div>
                <h2 style={{ marginTop: 0, color: "#1f2937" }}>Request Blood</h2>
                <p style={{ color: "#666" }}>
                  Need blood? Submit a request and we'll help you find matching donors in your area.
                </p>
                <button
                  style={{
                    marginTop: 16,
                    padding: "12px 24px",
                    borderRadius: 6,
                    background: "#f59e0b",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Request Now →
                </button>
              </div>

              <div
                onClick={() => setCurrentPage("ngo")}
                style={{
                  background: "#fff",
                  padding: 32,
                  borderRadius: 12,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  cursor: "pointer",
                  transition: "transform 0.2s",
                  border: "2px solid #dbeafe",
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <div style={{ fontSize: 48, marginBottom: 16 }}>🏥</div>
                <h2 style={{ marginTop: 0, color: "#1f2937" }}>Find NGOs & Blood Banks</h2>
                <p style={{ color: "#666" }}>
                  Discover well-known NGOs and blood banks in your region. Get in touch with verified organizations.
                </p>
                <button
                  style={{
                    marginTop: 16,
                    padding: "12px 24px",
                    borderRadius: 6,
                    background: "#3b82f6",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Explore →
              </button>
              </div>

              <div
                onClick={() => setCurrentPage("admin")}
                style={{
                  background: "#fff",
                  padding: 32,
                  borderRadius: 12,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  cursor: "pointer",
                  transition: "transform 0.2s",
                  border: "2px solid #f3f4f6",
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <div style={{ fontSize: 48, marginBottom: 16 }}>🔐</div>
                <h2 style={{ marginTop: 0, color: "#1f2937" }}>Admin Panel</h2>
                <p style={{ color: "#666" }}>
                  View matching donors and receivers, manage the system, and track blood donation requests.
                </p>
                <button
                  style={{
                    marginTop: 16,
                    padding: "12px 24px",
                    borderRadius: 6,
                    background: "#6b7280",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Access Panel →
              </button>
              </div>
            </div>

            <div style={{ marginTop: 60, background: "#fff", padding: 32, borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
            <h2 style={{ marginTop: 0, color: "#1f2937" }}>About LifeLink</h2>
              <p style={{ color: "#666", lineHeight: 1.8 }}>
                LifeLink is a platform dedicated to connecting blood donors with those in need. 
                Our mission is to ensure that no one suffers due to lack of blood availability. 
                We help you find verified NGOs and blood banks in your region, register as a donor, 
                and facilitate the matching process between donors and receivers.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24, marginTop: 32 }}>
                <div>
                  <h3 style={{ color: "#ef4444" }}>🩸 Easy Registration</h3>
                  <p style={{ color: "#666", fontSize: 14 }}>Simple and quick donor registration process</p>
                </div>
                <div>
                  <h3 style={{ color: "#ef4444" }}>📍 Location-Based</h3>
                  <p style={{ color: "#666", fontSize: 14 }}>Find NGOs and blood banks near you</p>
                </div>
                <div>
                  <h3 style={{ color: "#ef4444" }}>🔗 Smart Matching</h3>
                  <p style={{ color: "#666", fontSize: 14 }}>Automated matching of donors and receivers</p>
        </div>
        <div>
                  <h3 style={{ color: "#ef4444" }}>✅ Verified Organizations</h3>
                  <p style={{ color: "#666", fontSize: 14 }}>Only verified NGOs and blood banks listed</p>
                </div>
              </div>
          </div>
          </div>
        )}

        {currentPage === "donor" && <DonorRegistration />}
        {currentPage === "receiver" && <ReceiverRegistration />}
        {currentPage === "ngo" && <NGOPortal />}
        {currentPage === "admin" && <AdminPanel />}
      </main>

      <footer style={{ 
        background: "#1f2937", 
        color: "#fff", 
        padding: "32px 0", 
        marginTop: 60,
        textAlign: "center"
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>
          <p style={{ margin: 0, color: "#9ca3af" }}>© 2024 LifeLink. Connecting lives through blood donation.</p>
        </div>
      </footer>
    </div>
  );
}
