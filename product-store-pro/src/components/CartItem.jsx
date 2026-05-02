import { useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../redux/cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div
      style={{
        background: "#1a1a1a",
        color: "#fff",
        padding: "20px",
        marginBottom: "20px",
        borderRadius: "15px",
      }}
    >
      <h2>{item.title}</h2>
      <p>Price: ${item.price}</p>
      <p>Quantity: {item.quantity}</p>

      <button onClick={() => dispatch(increaseQty(item.id))}>
        +
      </button>

      <button onClick={() => dispatch(decreaseQty(item.id))}>
        -
      </button>

      <button onClick={() => dispatch(removeFromCart(item.id))}>
        Remove
      </button>
    </div>
  );
}

export default CartItem;