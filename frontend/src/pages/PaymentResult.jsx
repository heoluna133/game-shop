import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

function PaymentResult() {
  const [searchParams] = useSearchParams();

  const success = searchParams.get("success") === "true";
  const code = searchParams.get("code");
  const txnRef = searchParams.get("txnRef");

  useEffect(() => {
    if (success) {
      localStorage.removeItem("cart");
    }
  }, [success]);

  const getMessage = () => {
    switch (code) {
      case "00":
        return "Thanh toán thành công";
      case "24":
        return "Bạn đã hủy giao dịch";
      case "51":
        return "Tài khoản không đủ số dư";
      case "97":
        return "Chữ ký không hợp lệ";
      default:
        return "Thanh toán không thành công";
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>{getMessage()}</h1>
      <p>Mã phản hồi: {code || "N/A"}</p>
      <p>Mã giao dịch: {txnRef || "N/A"}</p>
      <Link to="/">Quay về trang chủ</Link>
    </div>
  );
}

export default PaymentResult;