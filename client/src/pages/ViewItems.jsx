import { useEffect, useState } from "react";
import "../css/ViewItem.css";

function ViewItems() {

  const [items, setItems] = useState([]);

  const fetchItems = async () => {

    try {

      const res = await fetch("http://localhost:5000/api/items", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      const data = await res.json();
      setItems(data);

    } catch (error) {
      console.log(error);
    }

  };

  useEffect(() => {
    fetchItems();
  }, []);


  const deleteItem = async (id) => {

    try {

      await fetch(`http://localhost:5000/api/items/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      alert("Item deleted successfully");

      fetchItems(); // refresh list

    } catch (error) {
      console.log(error);
    }

  };

  const userId = localStorage.getItem("userId");

  return (

    <div className="items-container">

      <h2>Lost / Found Items</h2>

      <div className="items-grid">

      {items.map((item) => (

        <div key={item._id} className="item-card">

          <p><b>Title:</b> {item.title}</p>

          <p><b>Description:</b> {item.description}</p>

          <p><b>Location:</b> {item.location}</p>

          <p><b>Type:</b> {item.type}</p>

          <p><b>Posted By:</b> {item.user?.name}</p>

          {userId === item.user?._id && (

            <button
            className="delete-btn"
            onClick={() => deleteItem(item._id)}
            >
              Delete
            </button>

          )}

        </div>

      ))}

      </div>

    </div>

  );

}

export default ViewItems;