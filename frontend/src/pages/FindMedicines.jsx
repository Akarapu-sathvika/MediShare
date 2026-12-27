import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function FindMedicines() {
  const { token } = useAuth();

  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/medicines",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch medicines");
        }

        setMedicines(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMedicines();
  }, [token]);

  const filteredMedicines = medicines.filter((medicine) =>
    medicine.medicineName
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px", background: "#f0fdf4", minHeight: "100vh" }}>
      <h1 style={{ color: "#166534" }}>Find Medicines</h1>

      <p>Browse available medicine listings.</p>

      <input
        type="text"
        placeholder="Search medicine name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "12px",
          width: "100%",
          maxWidth: "450px",
          marginBottom: "25px",
          borderRadius: "6px",
          border: "1px solid #ccc"
        }}
      />

      {loading && <p>Loading medicines...</p>}

      {error && <p role="alert" style={{ color: "red" }}>{error}</p>}

      {!loading && !error && filteredMedicines.length === 0 && (
        <p>No medicines found.</p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}
      >
        {filteredMedicines.map((medicine) => (
          <div
            key={medicine._id}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
            }}
          >
            <h3>{medicine.medicineName}</h3>

            <p>Quantity: {medicine.quantity}</p>

            <p>
              Expiry Date:{" "}
              {new Date(medicine.expiryDate).toLocaleDateString()}
            </p>

            <p>Location: {medicine.location}</p>
          </div>
        ))}
      </div>

      <p style={{ marginTop: "30px" }}>
        <Link to="/dashboard">← Back to Dashboard</Link>
      </p>
    </div>
  );
}

export default FindMedicines;