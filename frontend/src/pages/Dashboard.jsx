import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboard.service";

function Dashboard() {
  const [stats, setStats] = useState({
    totalReports: 0,
    totalLost: 0,
    totalFound: 0,
    totalOpen: 0,
    totalReturned: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        setError("Unable to load dashboard. Check backend connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    { title: "Total Reports", value: stats.totalReports, icon: "📋" },
    { title: "Lost Items", value: stats.totalLost, icon: "🔍" },
    { title: "Found Items", value: stats.totalFound, icon: "🎒" },
    { title: "Open Reports", value: stats.totalOpen, icon: "🟡" },
    { title: "Returned Items", value: stats.totalReturned, icon: "✅" },
  ];

  return (
    <div className="dashboard">
      <section className="welcome-section">
        <h1>Campus Lost & Found Portal</h1>
        <p>Helping students reconnect with their lost belongings.</p>
      </section>

      {loading && <p>Loading dashboard...</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <section className="stats-grid">
          {cards.map((card) => (
            <div className="stat-card" key={card.title}>
              <span className="stat-icon">{card.icon}</span>
              <h3>{card.title}</h3>
              <h2>{card.value}</h2>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default Dashboard;
