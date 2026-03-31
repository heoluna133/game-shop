import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function Checkout({ cart = [], user }) {
  const [payment, setPayment] = useState("vnpay");
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);

  const customerName =
    user?.name || user?.username || user?.fullName || "Unknown User";
  const customerEmail = user?.email || "No email";

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Bạn cần đăng nhập để thanh toán");
      return;
    }

    if (!cart.length) {
      alert("Giỏ hàng đang trống");
      return;
    }

    try {
      setLoading(true);

      let bankCode = "";
      if (payment === "vnpay_bank") bankCode = "VNBANK";
      if (payment === "vnpay_card") bankCode = "INTCARD";
      if (payment === "vnpay_qr") bankCode = "VNPAYQR";

      const orderDescription = `Thanh toan GameShop | ${customerName} | ${customerEmail}`;

      const res = await axios.post(
        "http://localhost:5000/api/vnpay/create-payment-url",
        {
          amount: total,
          orderDescription,
          bankCode,
        }
      );

      if (!res.data?.paymentUrl) {
        alert("Backend không trả về paymentUrl");
        return;
      }

      window.location.href = res.data.paymentUrl;
    } catch (error) {
      console.error("Checkout error:", error);
      alert(error.response?.data?.message || "Không thể chuyển sang VNPAY");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty-box">
          <h2>Checkout</h2>
          <p>Bạn cần đăng nhập để tiếp tục thanh toán.</p>
          <Link to="/login" className="checkout-login-btn">
            Đăng nhập ngay
          </Link>
        </div>
      </div>
    );
  }

  if (!cart.length) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty-box">
          <h2>Checkout</h2>
          <p>Giỏ hàng của bạn đang trống.</p>
          <Link to="/" className="checkout-login-btn">
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <h2>Checkout</h2>
        <p>Hoàn tất thông tin đơn hàng và chọn phương thức thanh toán</p>
      </div>

      <div className="checkout-container">
        <div className="checkout-left">
          <div className="checkout-card">
            <h3>Thông tin người mua</h3>

            <div className="info-box">
              <label>Họ và tên</label>
              <div className="readonly-field">{customerName}</div>
            </div>

            <div className="info-box">
              <label>Email</label>
              <div className="readonly-field">{customerEmail}</div>
            </div>

            <p className="account-note">
              Thông tin này được lấy từ tài khoản đang đăng nhập.
            </p>
          </div>

          <div className="checkout-card">
            <h3>Phương thức thanh toán</h3>

            <form onSubmit={handleCheckout}>
              <div className="payment-options">
                <label className={`payment-option ${payment === "vnpay" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="vnpay"
                    checked={payment === "vnpay"}
                    onChange={(e) => setPayment(e.target.value)}
                  />
                  <div>
                    <strong>VNPAY</strong>
                    <span>Chọn phương thức tại cổng thanh toán</span>
                  </div>
                </label>

                <label className={`payment-option ${payment === "vnpay_bank" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="vnpay_bank"
                    checked={payment === "vnpay_bank"}
                    onChange={(e) => setPayment(e.target.value)}
                  />
                  <div>
                    <strong>ATM / Nội địa</strong>
                    <span>Thanh toán qua tài khoản ngân hàng nội địa</span>
                  </div>
                </label>

                <label className={`payment-option ${payment === "vnpay_card" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="vnpay_card"
                    checked={payment === "vnpay_card"}
                    onChange={(e) => setPayment(e.target.value)}
                  />
                  <div>
                    <strong>Thẻ quốc tế</strong>
                    <span>Visa, MasterCard, JCB</span>
                  </div>
                </label>

                <label className={`payment-option ${payment === "vnpay_qr" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="vnpay_qr"
                    checked={payment === "vnpay_qr"}
                    onChange={(e) => setPayment(e.target.value)}
                  />
                  <div>
                    <strong>QR Pay</strong>
                    <span>Quét mã QR bằng app ngân hàng</span>
                  </div>
                </label>
              </div>

              <button
                type="submit"
                className="pay-btn"
                disabled={loading || !cart.length}
              >
                {loading ? "Đang chuyển sang VNPAY..." : "Thanh toán ngay"}
              </button>
            </form>
          </div>
        </div>

        <div className="checkout-right">
          <div className="checkout-summary">
            <h3>Đơn hàng của bạn</h3>

            <div className="summary-list">
              {cart.map((game, index) => (
                <div key={`${game._id || game.title}-${index}`} className="order-item">
                  <div className="order-item-left">
                    <img src={game.image} alt={game.title} />
                    <div>
                      <p className="order-title">{game.title}</p>
                      <span className="order-category">
                        {game.category || "Game"}
                      </span>
                    </div>
                  </div>

                  <p className="order-price">
                    {Number(game.price || 0).toLocaleString("vi-VN")} ₫
                  </p>
                </div>
              ))}
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row">
              <span>Số sản phẩm</span>
              <span>{cart.length}</span>
            </div>

            <div className="summary-row">
              <span>Tạm tính</span>
              <span>{total.toLocaleString("vi-VN")} ₫</span>
            </div>

            {/* <div className="summary-row">
              <span>Phí vận chuyển</span>
              <span>Miễn phí</span>
            </div> */}

            <div className="summary-divider"></div>

            <div className="summary-row total">
              <span>Tổng thanh toán</span>
              <span>{total.toLocaleString("vi-VN")} ₫</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;