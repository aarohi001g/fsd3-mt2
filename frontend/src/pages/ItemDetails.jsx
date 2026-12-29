import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getItem, updateItem } from "../services/item.service";

function ItemDetails() {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const data = await getItem(id);
        setItem(data.item || data);
      } catch (err) {
        setError("Unable to load item details.");
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;

    try {
      const updated = await updateItem(id, { status: newStatus });
      setItem(updated.item || updated);
      setMessage("Item status updated successfully!");
    } catch (err) {
      setMessage("Failed to update item status.");
    }
  };

  if (loading) return <p>Loading item details...</p>;
  if (error) return <p className="error-message">{error}</p>;
  if (!item) return <p>Item not found.</p>;

  return (
    <div className="details-container">
      <Link to="/browse" className="back-link">
        ← Back to Browse
      </Link>

      <h1>{item.itemName}</h1>

      <span className={`type-badge ${item.reportType.toLowerCase()}`}>
        {item.reportType}
      </span>

      <div className="details-card">
        <p>
          <strong>Description:</strong> {item.description}
        </p>
        <p>
          <strong>Category:</strong> {item.category}
        </p>
        <p>
          <strong>Location:</strong> {item.location}
        </p>
        <p>
          <strong>Report Date:</strong> {item.reportDate?.slice(0, 10)}
        </p>
        <p>
          <strong>Student Name:</strong> {item.studentName}
        </p>
        <p>
          <strong>Roll Number:</strong> {item.rollNumber}
        </p>
        <p>
          <strong>Contact Email:</strong> {item.contactEmail}
        </p>

        <p>
          <strong>Current Status:</strong> {item.status}
        </p>

        <label>Update Status:</label>
        <select value={item.status} onChange={handleStatusChange}>
          <option value="Open">Open</option>
          <option value="Claimed">Claimed</option>
          <option value="Returned">Returned</option>
        </select>

        {message && <p className="form-message">{message}</p>}
      </div>
    </div>
  );
}

export default ItemDetails;
