import { useEffect, useState } from "react";
import { getItems, deleteItem } from "../services/item.service";
import ItemList from "../components/ItemList";

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [reportType, setReportType] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const fetchItems = async () => {
    try {
      const data = await getItems();
      setItems(Array.isArray(data) ? data : data.items || []);
    } catch (err) {
      setError("Unable to load items. Check backend connection.");
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    try {
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert("Failed to delete item.");
    }
  };

  const filteredItems = items.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.itemName.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText) ||
      item.location.toLowerCase().includes(searchText) ||
      item.category.toLowerCase().includes(searchText);

    const matchesType = !reportType || item.reportType === reportType;

    const matchesCategory = !category || item.category === category;

    return matchesSearch && matchesType && matchesCategory;
  });

  return (
    <div className="browse-page">
      <h1>Browse Lost & Found Items</h1>
      <p>Search and explore reported campus belongings.</p>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search item name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {[
            "Electronics",
            "ID Card",
            "Books",
            "Bags",
            "Accessories",
            "Other",
          ].map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="error-message">{error}</p>}

      <ItemList items={filteredItems} onDelete={handleDelete} />
    </div>
  );
}

export default BrowseItems;
