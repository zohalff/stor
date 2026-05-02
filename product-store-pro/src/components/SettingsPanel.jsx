import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

function SettingsPanel() {
  const { state, dispatch } = useContext(SettingsContext);

  return (
    <div className="settings-box">
      <h3>⚙️ Store Controls</h3>

      <div className="settings-row">
        <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
          {state.darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>

        <button onClick={() => dispatch({ type: "TOGGLE_VIEW" })}>
          {state.gridView ? "🔳 Grid View" : "📃 List View"}
        </button>
      </div>
    </div>
  );
}

export default SettingsPanel;