import { Link } from "react-router-dom";

function ItemList({ items, onDelete }) {
  if (items.length === 0) {
    return <p className="empty-message">No items found.</p>;
  }

  return (
    <div className="items-grid">
      {items.map((item) => (
        <div className="item-card" key={item._id}>
          <span className={`type-badge ${item.reportType.toLowerCase()}`}>
            {item.reportType}
          </span>

          <h3>{item.itemName}</h3>
          <p>{item.description}</p>
          <p>
            <strong>Category:</strong> {item.category}
          </p>
          <p>
            <strong>Location:</strong> {item.location}
          </p>
          <p>
            <strong>Date:</strong> {item.reportDate?.slice(0, 10)}
          </p>
          <p>
            <strong>Status:</strong> {item.status}
          </p>

          <div className="item-actions">
            <Link to={`/items/${item._id}`}>View Details</Link>
            <button onClick={() => onDelete(item._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ItemList;
