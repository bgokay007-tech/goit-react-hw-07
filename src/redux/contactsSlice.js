import { createSlice, createSelector } from "@reduxjs/toolkit";
import { fetchContacts, addContact, deleteContact } from "./contactsOps";
import { selectNameFilter } from "./filtersSlice";

const initialState = {
    items: [],
    loading: false,
    error: null,
};

const slice = createSlice({
    name: "contacts",
    initialState,
    extraReducers: builder =>
        builder
            .addCase(fetchContacts.pending, state => {
                state.loading = true;
            })
            .addCase(fetchContacts.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchContacts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(addContact.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })

            .addCase(deleteContact.fulfilled, (state, action) => {
                state.items = state.items.filter(i => i.id !== action.payload);
            }),
});

export const contactsReducer = slice.reducer;

export const selectContacts = state => state.contacts.items;

export const selectFilteredContacts = createSelector(
    [selectContacts, selectNameFilter],
    (contacts, filter) =>
        contacts.filter(c =>
            c.name.toLowerCase().includes(filter.toLowerCase())
        )
);