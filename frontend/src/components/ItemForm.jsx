import { useState } from "react";
import { createItem } from "../services/item.service";

function ItemForm() {
  const [formData, setFormData] = useState({
    itemName: "",
    description: "",
    reportType: "Lost",
    category: "Electronics",
    location: "",
    reportDate: "",
    studentName: "",
    rollNumber: "",
    contactEmail: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await createItem(formData);
      setMessage("Item reported successfully!");

      setFormData({
        itemName: "",
        description: "",
        reportType: "Lost",
        category: "Electronics",
        location: "",
        reportDate: "",
        studentName: "",
        rollNumber: "",
        contactEmail: "",
      });
    } catch (error) {
      setMessage("Failed to report item. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h1>Report Lost or Found Item</h1>
      <p>Fill in the details below to submit your report.</p>

      <form onSubmit={handleSubmit} className="item-form">
        <label>Item Name</label>
        <input
          name="itemName"
          value={formData.itemName}
          onChange={handleChange}
          placeholder="Enter item name"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the item"
          required
        />

        <label>Report Type</label>
        <select
          name="reportType"
          value={formData.reportType}
          onChange={handleChange}
        >
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>

        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          {[
            "Electronics",
            "ID Card",
            "Books",
            "Bags",
            "Accessories",
            "Other",
          ].map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <label>Location</label>
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Where was it lost or found?"
          required
        />

        <label>Report Date</label>
        <input
          type="date"
          name="reportDate"
          value={formData.reportDate}
          onChange={handleChange}
          required
        />

        <label>Student Name</label>
        <input
          name="studentName"
          value={formData.studentName}
          onChange={handleChange}
          required
        />

        <label>Roll Number</label>
        <input
          name="rollNumber"
          value={formData.rollNumber}
          onChange={handleChange}
          required
        />

        <label>Contact Email</label>
        <input
          type="email"
          name="contactEmail"
          value={formData.contactEmail}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Report"}
        </button>
      </form>

      {message && <p className="form-message">{message}</p>}
    </div>
  );
}

export default ItemForm;
