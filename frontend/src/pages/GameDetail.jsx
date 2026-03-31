import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";

function GameDetail({
  addToCart,
  addToWishlist,
  removeFromWishlist,
  wishlist = [],
  user,
}) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGameDetail = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get(`http://localhost:5000/api/games/${id}`);
        setGame(res.data);
      } catch (err) {
        console.error("Lỗi khi tải chi tiết game:", err);
        setError("Không thể tải thông tin game. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };

    fetchGameDetail();
  }, [id]);

  const isWishlisted = useMemo(() => {
    if (!game) return false;
    return wishlist.some((item) => item._id === game._id);
  }, [wishlist, game]);

  const handleWishlist = () => {
    if (!user) {
      alert("Bạn cần đăng nhập để dùng wishlist");
      return;
    }

    if (!game) return;

    if (isWishlisted) {
      removeFromWishlist(game._id);
    } else {
      addToWishlist(game);
    }
  };

  const handleAddToCart = () => {
    if (!game) return;
    addToCart(game);
  };

  if (loading) {
    return (
      <div className="detail-page">
        <div className="detail-status-box">
          <h2 className="detail-message">Đang tải chi tiết game...</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="detail-page">
        <div className="detail-status-box">
          <h2 className="detail-message error-text">{error}</h2>
          <button className="detail-back-btn" onClick={() => navigate(-1)}>
            Quay lại
          </button>
        </div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="detail-page">
        <div className="detail-status-box">
          <h2 className="detail-message">Không tìm thấy game</h2>
          <Link to="/" className="detail-home-btn">
            Về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="detail-topbar">
        <button className="detail-back-btn" onClick={() => navigate(-1)}>
          ← Quay lại
        </button>

        <div className="detail-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{game.category || "Game"}</span>
          <span>/</span>
          <strong>{game.title}</strong>
        </div>
      </div>

      <div className="detail-layout">
        <div className="detail-image-box">
          <div className="detail-image-container">
            <img
              src={game.image}
              alt={game.title}
              className="detail-image"
            />
          </div>
        </div>

        <div className="detail-info-box">
          <span className="detail-category-badge">
            {game.category || "Game"}
          </span>

          <h1 className="detail-title">{game.title}</h1>

          <div className="detail-meta">
            <div className="detail-meta-item">
              <span className="meta-label">Mã game</span>
              <span className="meta-value">{game._id?.slice(-8) || "N/A"}</span>
            </div>

            {/* <div className="detail-meta-item">
              <span className="meta-label">Trạng thái</span>
              <span className="meta-value in-stock">Đã mua</span>
            </div> */}

            <div className="detail-meta-item">
              <span className="meta-label">Thể loại</span>
              <span className="meta-value">{game.category || "Game"}</span>
            </div>
          </div>

          <div className="detail-price-row">
            <span className="detail-price">
              {Number(game.price || 0).toLocaleString("vi-VN")}đ
            </span>
          </div>

          <p className="detail-description">
            {game.description || "No description available for this game yet."}
          </p>

          <div className="detail-feature-list">
            <div className="detail-feature-item">✔ Sản phẩm kỹ thuật số</div>
            <div className="detail-feature-item">✔ Thanh toán nhanh qua VNPAY</div>
            <div className="detail-feature-item">✔ Hỗ trợ wishlist và cart</div>
          </div>

          <div className="detail-actions">
            <button className="detail-buy-btn" onClick={handleAddToCart}>
              Add To Cart
            </button>

            <button
              className={`wishlist-detail-btn ${isWishlisted ? "active" : ""}`}
              onClick={handleWishlist}
            >
              {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameDetail;