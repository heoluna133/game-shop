import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import GameDetail from "./pages/GameDetail";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import Wishlist from "./pages/Wishlist";
import PaymentResult from "./pages/PaymentResult";

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const fetchWishlist = async () => {
      const token = localStorage.getItem("token");

      if (!user || !token) {
        setWishlist([]);
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/api/wishlist", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setWishlist(res.data);
      } catch (error) {
        console.error("Lỗi load wishlist:", error);
        setWishlist([]);
      }
    };

    fetchWishlist();
  }, [user]);

  const addToCart = (game) => {
    setCart((prev) => [...prev, game]);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCart([]);
  };

  const addToWishlist = async (game) => {
    const token = localStorage.getItem("token");

    if (!user || !token) {
      alert("Phiên đăng nhập không hợp lệ, vui lòng đăng nhập lại");
      handleLogout();
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost:5000/api/wishlist/${game._id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setWishlist(res.data);
    } catch (error) {
      console.error("Lỗi thêm wishlist:", error);

      if (error.response?.status === 401) {
        alert("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại");
        handleLogout();
        return;
      }

      alert(error.response?.data?.message || "Không thể thêm vào wishlist");
    }
  };

  const removeFromWishlist = async (gameId) => {
    const token = localStorage.getItem("token");

    if (!user || !token) {
      alert("Phiên đăng nhập không hợp lệ, vui lòng đăng nhập lại");
      handleLogout();
      return;
    }

    try {
      const res = await axios.delete(
        `http://localhost:5000/api/wishlist/${gameId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setWishlist(res.data);
    } catch (error) {
      console.error("Lỗi xóa wishlist:", error);

      if (error.response?.status === 401) {
        alert("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại");
        handleLogout();
        return;
      }

      alert(error.response?.data?.message || "Không thể xóa khỏi wishlist");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setWishlist([]);
    setCart([]);
  };

  const isAdmin = user?.role === "admin";

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              addToCart={addToCart}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
              wishlist={wishlist}
              cart={cart}
              user={user}
              logout={handleLogout}
            />
          }
        />

        <Route
          path="/wishlist"
          element={
            user ? (
              <Wishlist
                wishlist={wishlist}
                removeFromWishlist={removeFromWishlist}
                addToCart={addToCart}
                cart={cart}
                user={user}
                logout={handleLogout}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              user={user}
              logout={handleLogout}
            />
          }
        />

        <Route
          path="/game/:id"
          element={
            <GameDetail
              addToCart={addToCart}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
              wishlist={wishlist}
              user={user}
            />
          }
        />

        <Route
          path="/admin"
          element={isAdmin ? <Admin /> : <Navigate to="/" replace />}
        />

        <Route
          path="/login"
          element={
            user ? <Navigate to="/" replace /> : <Login setUser={setUser} />
          }
        />

        <Route
          path="/register"
          element={user ? <Navigate to="/" replace /> : <Register />}
        />

        <Route
          path="/checkout"
          element={
            <Checkout
              cart={cart}
              clearCart={clearCart}
              user={user}
              logout={handleLogout}
            />
          }
        />

        <Route path="/payment-result" element={<PaymentResult />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;