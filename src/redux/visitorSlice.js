import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  visitors: [],
};

const visitorSlice = createSlice({
  name: "visitor",
  initialState,

  reducers: {

    addVisitor: (state, action) => {
      state.visitors.push(action.payload);
    },

    deleteVisitor: (state, action) => {
      state.visitors = state.visitors.filter(
        (visitor) => visitor.id !== action.payload
      );
    },

    updateVisitor: (state, action) => {
      const index = state.visitors.findIndex(
        (visitor) => visitor.id === action.payload.id
      );

      if (index !== -1) {
        state.visitors[index] = action.payload;
      }
    },

  toggleStatus: (state, action) => {
  const visitor = state.visitors.find(
    (v) => v.id === action.payload
  );

  if (visitor) {
    if (visitor.status === "Checked In") {
      visitor.status = "Checked Out";
      visitor.checkOutTime = new Date().toLocaleString();
    } else {
      visitor.status = "Checked In";
      visitor.checkInTime = new Date().toLocaleString();
      visitor.checkOutTime = null;
    }
  }
},
  },
});

export const {
  addVisitor,
  deleteVisitor,
  updateVisitor,
  toggleStatus,
} = visitorSlice.actions;

export default visitorSlice.reducer;