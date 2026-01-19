import "./assets/style.css";

export default function Dashboard() {
  const cards = [
    { title: "Total Active Users", color: "green", icon: "👤" },
    { title: "Renewal Users", color: "red", icon: "🔄" },
    { title: "Today's Enrollment", color: "light-green", icon: "👤" },
    { title: "Total Active Users", color: "blue", icon: "👤" },
    { title: "Payment Pending", color: "purple", icon: "💳" },
    { title: "Coming Soon", color: "brown", icon: "💳" },
  ];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        
        <h2>Dashboard</h2>
      </header>

      {/* Cards */}
      <div className="dashboard-grid">
        {cards.map((card, index) => (
          <div key={index} className={`dashboard-card ${card.color}`}>
            <div className="card-icon">{card.icon}</div>
            <p>{card.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
