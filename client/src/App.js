import { useEffect, useState } from "react";
import axios from "axios";
import Login from "./login";
import Logo from "./assets/logo.png";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");

  const [leads, setLeads] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  // Fixed API URL for Render production
  const API = `${process.env.REACT_APP_BACKEND_URL.replace(/\/$/, "")}/api/leads`;

  // FETCH LEADS
  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API);
      setLeads(res.data);
    } catch (err) {
      console.error("Fetch Leads Error:", err);
      alert("Failed to fetch leads. Check backend connection.");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user) fetchLeads();
  }, [user]);

  // LOGIN CHECK
  if (!user) return <Login onLogin={setUser} />;

  // ADD LEAD
  const addLead = async () => {
    if (!name || !email || !company) return;
    try {
      await axios.post(API, { name, email, company });
      setName(""); setEmail(""); setCompany("");
      fetchLeads();
    } catch (err) {
      console.error("Add Lead Error:", err);
      alert("Failed to add lead.");
    }
  };

  // DELETE LEAD
  const deleteLead = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchLeads();
    } catch (err) {
      console.error("Delete Lead Error:", err);
    }
  };

  // UPDATE STATUS
  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API}/${id}`, { status });
      fetchLeads();
    } catch (err) {
      console.error("Update Status Error:", err);
    }
  };

  // FILTER & SEARCH
  const filteredLeads = leads.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(search.toLowerCase());
    if (filter === "All") return matchesSearch;
    if (filter === "High") return l.priority === "High" && matchesSearch;
    if (filter === "Converted") return l.status === "Converted" && matchesSearch;
    return matchesSearch;
  });

  // CHART DATA
  const statusData = [
    { name: "New", value: leads.filter(l => l.status === "New").length },
    { name: "Contacted", value: leads.filter(l => l.status === "Contacted").length },
    { name: "Converted", value: leads.filter(l => l.status === "Converted").length }
  ];
  const priorityData = [
    { name: "High", value: leads.filter(l => l.priority === "High").length },
    { name: "Medium", value: leads.filter(l => l.priority === "Medium").length },
    { name: "Low", value: leads.filter(l => l.priority === "Low").length }
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Segoe UI", background: "#f0f2f5" }}>

      {/* SIDEBAR */}
      <div style={{
        width: "240px",
        background: "#111827",
        color: "white",
        padding: "25px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "30px" }}>
            <img src={Logo} alt="Logo" style={{ width: "45px", height: "45px" }} />
            <h2 style={{ margin: 0 }}>AgentFlow</h2>
          </div>

          {["dashboard", "leads", "analytics"].map(item => (
            <div
              key={item}
              onClick={() => setPage(item)}
              style={{
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "10px",
                cursor: "pointer",
                background: page === item ? "#2563eb" : "transparent",
                transition: "0.3s",
                fontWeight: page === item ? "bold" : "normal"
              }}
            >
              {item === "dashboard" && "📊 Dashboard"}
              {item === "leads" && "📋 Leads"}
              {item === "analytics" && "📈 Analytics"}
            </div>
          ))}
        </div>

        <button
          onClick={() => setUser(null)}
          style={{
            padding: "10px",
            background: "#ef4444",
            border: "none",
            borderRadius: "8px",
            color: "white",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: "30px", display: "flex", flexDirection: "column", gap: "25px" }}>

        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={{ margin: 0, color: "#1e293b" }}>{page.toUpperCase()}</h1>
          <input
            placeholder="🔍 Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              width: "250px"
            }}
          />
        </div>

        {/* DASHBOARD */}
        {page === "dashboard" && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
              <Card title="Total Leads" value={leads.length} />
              <Card title="Converted" value={leads.filter(l => l.status === "Converted").length} />
              <Card title="High Priority" value={leads.filter(l => l.priority === "High").length} />
            </div>

            <div style={cardStyle}>
              <h3>Lead Status Analytics</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={statusData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#2563eb" animationDuration={1500} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={cardStyle}>
              <h3>Priority Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={priorityData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#f59e0b" animationDuration={1500} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {/* LEADS */}
        {page === "leads" && (
          <>
            <div style={cardStyle}>
              <h3>Add Lead</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "10px" }}>
                <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
                <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
                <input placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} style={inputStyle} />
                <button onClick={addLead} style={primaryBtn}>Add</button>
              </div>
            </div>

            {loading && <p>Loading...</p>}
            {!loading && filteredLeads.length === 0 && <p>No leads found.</p>}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "15px" }}>
              {filteredLeads.map(lead => (
                <div key={lead._id} style={leadCard}>
                  <h3>{lead.name}</h3>
                  <p>{lead.email}</p>
                  <p>{lead.company}</p>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "5px" }}>
                    <span style={{
                      padding: "4px 10px",
                      borderRadius: "20px",
                      background:
                        lead.priority === "High" ? "#ef4444" :
                        lead.priority === "Medium" ? "#f59e0b" :
                        "#22c55e",
                      color: "white",
                      fontSize: "12px"
                    }}>{lead.priority}</span>

                    <select value={lead.status} onChange={(e) => updateStatus(lead._id, e.target.value)}
                      style={{ padding: "6px", borderRadius: "6px", cursor: "pointer" }}>
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Converted">Converted</option>
                    </select>
                  </div>

                  <button onClick={() => deleteLead(lead._id)} style={deleteBtn}>Delete</button>

                  <p style={{ marginTop: "8px", color: "#16a34a" }}>💡 {lead.recommendation}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ANALYTICS */}
        {page === "analytics" && (
          <div style={cardStyle}>
            <h3>Full Analytics</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={statusData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#2563eb" animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

      </div>
    </div>
  );
}

// COMPONENTS & STYLES
const Card = ({ title, value }) => (
  <div style={{ ...cardStyle, transition: "0.3s", cursor: "default" }}
    onMouseEnter={e => e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)"}
    onMouseLeave={e => e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)"}>
    <h4>{title}</h4>
    <h2>{value}</h2>
  </div>
);

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
};

const inputStyle = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const primaryBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  padding: "10px"
};

const deleteBtn = {
  marginTop: "10px",
  padding: "6px",
  background: "#ef4444",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const leadCard = {
  background: "white",
  padding: "15px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  transition: "0.3s"
};

export default App;