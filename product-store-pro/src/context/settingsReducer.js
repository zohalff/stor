export const initialState = {
  darkMode: true,
  gridView: true,
  selectedCategory: "all",
};

export const settingsReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_THEME":
      return {
        ...state,
        darkMode: !state.darkMode,
      };

    case "TOGGLE_VIEW":
      return {
        ...state,
        gridView: !state.gridView,
      };

    case "SET_CATEGORY":
      return {
        ...state,
        selectedCategory: action.payload,
      };

    default:
      return state;
  }
};