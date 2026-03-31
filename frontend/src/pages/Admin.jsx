import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const token = localStorage.getItem("token");

  const emptyForm = {
    title: "",
    price: "",
    image: "",
    description: "",
    category: "",
  };

  const [games, setGames] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const fetchGames = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/games");
      setGames(res.data);
    } catch (err) {
      console.log(err);
      setError("Không tải được danh sách game");
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/games/${editingId}`,
          {
            ...form,
            price: Number(form.price),
          },
          authConfig
        );

        setMessage("Cập nhật game thành công");
      } else {
        await axios.post(
          "http://localhost:5000/api/games",
          {
            ...form,
            price: Number(form.price),
          },
          authConfig
        );

        setMessage("Thêm game thành công");
      }

      resetForm();
      fetchGames();
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Có lỗi xảy ra");
    }
  };

  const handleEdit = (game) => {
    setForm({
      title: game.title || "",
      price: game.price || "",
      image: game.image || "",
      description: game.description || "",
      category: game.category || "",
    });

    setEditingId(game._id);
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa game này không?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/games/${id}`, authConfig);
      setMessage("Xóa game thành công");
      setError("");
      fetchGames();

      if (editingId === id) {
        resetForm();
      }
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Xóa game thất bại");
    }
  };

  return (
    <div className="admin-page">
      <h1 className="admin-title">Game Management</h1>

      <div className="admin-container">
        <div className="admin-form-card">
          <h2>{editingId ? "Edit Game" : "Add New Game"}</h2>

          {message && <p className="success">{message}</p>}
          {error && <p className="error">{error}</p>}

          <form onSubmit={handleSubmit} className="admin-form">
            <input
              type="text"
              name="title"
              placeholder="Game title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="image"
              placeholder="Image URL"
              value={form.image}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              rows="5"
              required
            />

            <div className="admin-form-actions">
              <button type="submit">
                {editingId ? "Update Game" : "Add Game"}
              </button>

              {editingId && (
                <button type="button" className="cancel-btn" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="admin-list-card">
          <h2>Game List</h2>

          <div className="admin-game-list">
            {games.map((game) => (
              <div key={game._id} className="admin-game-item">
                <img src={game.image} alt={game.title} className="admin-game-image" />

                <div className="admin-game-info">
                  <h3>{game.title}</h3>
                  <p><strong>Category:</strong> {game.category}</p>
                  <p><strong>Price:</strong> {Number(game.price).toLocaleString("vi-VN")} ₫</p>
                  <p className="admin-game-desc">{game.description}</p>
                </div>

                <div className="admin-game-actions">
                  <button className="edit-btn" onClick={() => handleEdit(game)}>
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(game._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;