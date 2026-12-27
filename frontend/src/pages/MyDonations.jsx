import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MyDonations() {
  const { token } = useAuth();

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyDonations = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/medicines/my-donations",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch donations"
          );
        }

        setDonations(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyDonations();
  }, [token]);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f0fdf4",
        padding: "30px"
      }}
    >
      <h1 style={{ color: "#166534" }}>
        My Donations
      </h1>

      <p>View medicines you have submitted for donation.</p>

      {loading && <p>Loading donations...</p>}

      {error && (
        <p role="alert" style={{ color: "red" }}>
          {error}
        </p>
      )}

      {!loading && !error && donations.length === 0 && (
        <p>You haven't donated any medicines yet.</p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "25px"
        }}
      >
        {donations.map((medicine) => (
          <div
            key={medicine._id}
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
            }}
          >
            <h3>{medicine.medicineName}</h3>

            <p>Quantity: {medicine.quantity}</p>

            <p>
              Expiry Date:{" "}
              {new Date(
                medicine.expiryDate
              ).toLocaleDateString()}
            </p>

            <p>Location: {medicine.location}</p>
          </div>
        ))}
      </div>

      <p style={{ marginTop: "30px" }}>
        <Link to="/dashboard">
          ← Back to Dashboard
        </Link>
      </p>
    </div>
  );
}

export default MyDonations;
