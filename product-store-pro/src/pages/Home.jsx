import ProductList from "../components/ProductList";
import SettingsPanel from "../components/SettingsPanel";

function Home() {
  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          marginTop: "20px",
        }}
      >
        🛍️ Modern Product Store 🔥
      </h1>

      <SettingsPanel />
      <ProductList />
    </div>
  );
}

export default Home;