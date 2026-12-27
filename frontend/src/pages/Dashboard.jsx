import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#f0fdf4",
      fontFamily: "Arial, sans-serif"
    },

    navbar: {
      backgroundColor: "#15803d",
      color: "white",
      padding: "18px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "12px"
    },

    logo: {
      fontSize: "24px",
      fontWeight: "bold"
    },

    logoutButton: {
      backgroundColor: "#ffffff",
      color: "#15803d",
      border: "none",
      padding: "10px 18px",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "bold"
    },

    content: {
      maxWidth: "1100px",
      margin: "auto",
      padding: "35px 20px"
    },

    welcomeCard: {
      backgroundColor: "#ffffff",
      padding: "30px",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      marginBottom: "30px"
    },

    title: {
      color: "#166534",
      marginBottom: "10px"
    },

    subtitle: {
      color: "#666"
    },

    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: "20px"
    },

    card: {
      backgroundColor: "#ffffff",
      padding: "25px",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
    },

    cardTitle: {
      color: "#166534",
      marginBottom: "12px"
    },

    cardText: {
      color: "#666",
      lineHeight: "1.6",
      marginBottom: "20px"
    },

    actionButton: {
      display: "inline-block",
      backgroundColor: "#16a34a",
      color: "white",
      padding: "12px 18px",
      borderRadius: "6px",
      textDecoration: "none",
      fontWeight: "bold"
    },

    footer: {
      textAlign: "center",
      padding: "25px",
      color: "#666",
      marginTop: "30px"
    }
  };

  return (
    <div style={styles.container}>
      {/* Navigation Bar */}
      <nav style={styles.navbar}>
        <div style={styles.logo}>✚ MediShare</div>

        <button
          type="button"
          style={styles.logoutButton}
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>

      {/* Dashboard Content */}
      <main style={styles.content}>
        <section style={styles.welcomeCard}>
          <h1 style={styles.title}>
            Welcome, {user?.name || "User"}!
          </h1>

          <p style={styles.subtitle}>
            Manage your medicine donations and explore
            available medicines through MediShare.
          </p>
        </section>

        {/* Feature Cards */}
        <section style={styles.grid}>
          {/* Donate Medicine */}
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              💊 Donate Medicine
            </h2>

            <p style={styles.cardText}>
              Share eligible unused medicines through
              the MediShare donation system.
            </p>

            <Link
              to="/donate"
              style={styles.actionButton}
            >
              Donate Medicine
            </Link>
          </div>

          {/* Find Medicines */}
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              🔍 Find Medicines
            </h2>

            <p style={styles.cardText}>
              Browse available medicine listings
              shared by donors.
            </p>

            <Link
              to="/medicines"
              style={styles.actionButton}
            >
              Find Medicines
            </Link>
          </div>

          {/* My Donations */}
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              📋 My Donations
            </h2>

            <p style={styles.cardText}>
              View medicines you have submitted
              for donation.
            </p>

            <Link
              to="/my-donations"
              style={styles.actionButton}
            >
              View My Donations
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        © {new Date().getFullYear()} MediShare.
        Built with the MERN Stack.
      </footer>
    </div>
  );
}

export default Dashboard;