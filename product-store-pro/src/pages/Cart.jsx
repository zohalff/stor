import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";

function Cart() {
  const { cartItems, totalPrice } = useSelector(
    (state) => state.cart
  );

  return (
    <div style={{ padding: "30px" }}>
      <h1>Cart 🛒</h1>

      <h3>Total: ${totalPrice.toFixed(2)}</h3>

      {cartItems.length === 0 ? (
        <h3>No items</h3>
      ) : (
        cartItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))
      )}
    </div>
  );
}

export default Cart;