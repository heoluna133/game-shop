import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Wishlist({
  wishlist = [],
  removeFromWishlist,
  addToCart,
  cart = [],
  user,
  logout,
}) {
  return (
    <div>
      <Navbar cart={cart} wishlist={wishlist} user={user} logout={logout} />

      <div className="wishlist-page">
        <h1 className="wishlist-title">My Wishlist</h1>

        {wishlist.length === 0 ? (
          <div className="empty-state">
            Your wishlist is empty. <Link to="/">Explore games now</Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map((game) => (
              <div className="wishlist-card" key={game._id}>
                <div className="wishlist-card-image-wrap">
                  <img src={game.image} alt={game.title} />
                </div>

                <div className="wishlist-card-body">
                  <span className="game-category-badge">{game.category}</span>

                  <h3>{game.title}</h3>

                  <p className="game-price">
                    {Number(game.price).toLocaleString("vi-VN")}đ
                  </p>

                  <div className="wishlist-actions">
                    <Link to={`/game/${game._id}`} className="detail-link-btn">
                      View Detail
                    </Link>

                    <button
                      className="buy-btn small"
                      onClick={() => addToCart(game)}
                    >
                      Add To Cart
                    </button>

                    <button
                      className="remove-wishlist-btn"
                      onClick={() => removeFromWishlist(game._id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;