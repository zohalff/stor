import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const { totalQuantity } = useSelector(
    (state) => state.cart
  );

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px",
        background: "#000",
        borderBottom: "1px solid #333",
      }}
    >
      <h2>🛒 Store</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/">Home</Link>
        <Link to="/cart">
          Cart ({totalQuantity})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;