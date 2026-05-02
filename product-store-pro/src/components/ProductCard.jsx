import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const { state } = useContext(SettingsContext);

  // 👇 اینجا دقیقاً جای درستشه
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    dispatch(addToCart(product));
  };

  return (
    <Link
      to={`/product/${product.id}`}
      style={{ textDecoration: "none" }}
    >
      <div
        className="card-hover"
        style={{
          background: state.darkMode ? "#111" : "#fff",
          color: state.darkMode ? "#fff" : "#111",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
        }}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{
            width: "100%",
            height: "200px",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />

        <h2 style={{ fontSize: "18px", marginTop: "10px" }}>
          {product.title}
        </h2>

        <p>${product.price}</p>
        <p style={{ fontSize: "12px", opacity: 0.7 }}>
          {product.category}
        </p>

        <button
          onClick={handleAddToCart}
          style={{
            marginTop: "10px",
            padding: "10px",
            width: "100%",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            background: "#000",
            color: "#fff",
          }}
        >
          Add To Cart
        </button>
      </div>
    </Link>
  );
}

export default ProductCard;