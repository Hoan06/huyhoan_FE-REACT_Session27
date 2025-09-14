import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1 style={{ color: "red" }}>404</h1>
      <p>Trang bạn tìm không tồn tại.</p>
      <div style={{ marginTop: "16px" }}>
        <button
          style={{
            marginRight: "10px",
            padding: "8px 14px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
          onClick={() => navigate("/homeBai7")}
        >
          Quay về trang chủ
        </button>

        <button
          style={{
            padding: "8px 14px",
            background: "#6b7280",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
          onClick={() => navigate(-1)}
        >
          Quay lại
        </button>
      </div>
    </div>
  );
}
