import {createSlice } from '@reduxjs/toolkit';

const ticketSlice = createSlice({
        name: 'ticketBook',
        initialState: [],
        reducers: {
                bookTicket(state, action) {
                        state.push(action.payload);
                },

                cancelTicket(state, action) {
                        const index = state.findIndex(ticket => ticket.id === action.payload);
                        if(index !== -1 ) {
                                state.splice(0, 1);
                        }
                }
        }
});

export default ticketSlice.reducer;
export let {bookTicket, cancelTicket} = ticketSlice.actions;