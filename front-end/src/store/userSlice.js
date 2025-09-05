import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
        user: null
  },
  reducers: {
    addUser(state, action) {
      const {user} = action.payload;
      state.user = user;
    },
    removeUser(state) {
      state.user = null;
    },
  },
});

export default userSlice.reducer;

export let { addUser, removeUser } = userSlice.actions;
