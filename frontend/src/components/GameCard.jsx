import { Link } from "react-router-dom";

function GameCard({
  game,
  addToCart,
  addToWishlist,
  removeFromWishlist,
  isWishlisted,
  user,
}) {
  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      alert("Bạn cần đăng nhập để dùng wishlist");
      return;
    }

    if (isWishlisted) {
      removeFromWishlist(game._id);
    } else {
      addToWishlist(game);
    }
  };

  return (
    <div className="game-card">
      <div className="game-card-image-wrap">
        <img
          src={game.image}
          alt={game.title}
          className="game-card-image"
        />

        <button
          type="button"
          className={`wishlist-icon-btn ${isWishlisted ? "active" : ""}`}
          onClick={handleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isWishlisted ? "♥" : "♡"}
        </button>
      </div>

      <div className="game-card-body">
        <span className="game-category-badge">{game.category}</span>

        <h3 className="game-title">{game.title}</h3>

        <p className="game-price">
          {Number(game.price).toLocaleString("vi-VN")}đ
        </p>

        <div className="game-card-actions">
          <Link to={`/game/${game._id}`} className="detail-link-btn">
            View Detail
          </Link>

          <button
            type="button"
            className="buy-btn small"
            onClick={() => addToCart(game)}
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default GameCard;