import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function DonateMedicine() {
  const { token } = useAuth();

  const [formData, setFormData] = useState({
    medicineName: "",
    quantity: "",
    expiryDate: "",
    location: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/medicines/donate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setMessage("Medicine donated successfully!");

      setFormData({
        medicineName: "",
        quantity: "",
        expiryDate: "",
        location: ""
      });

    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Donate Medicine</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="medicineName"
          placeholder="Medicine Name"
          value={formData.medicineName}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          min="1"
          value={formData.quantity}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="expiryDate"
          value={formData.expiryDate}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Donate Medicine
        </button>
      </form>

      <p role="status">{message}</p>
    </div>
  );
}

export default DonateMedicine;