import {configureStore} from '@reduxjs/toolkit'
import ticketSlice from './ticketSlice'
import userSlice from './userSlice'

export const store = configureStore({
        reducer: {
                ticket: ticketSlice,
                user: userSlice
        }
});

export default store;