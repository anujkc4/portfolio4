import { createSlice } from "@reduxjs/toolkit";

const initialstate = {
  mode: "dark",
};

const themeSlice = createSlice({
  name: "theme",
  initialstate,
  reducers: {
    toogleTheme: (state) => {
      state.mode = state.mode === "dark" ? "light" : "dark";
    },
  },
});

export const { toogleTheme } = themeSlice.actions;
export default themeSlice.reducer;
