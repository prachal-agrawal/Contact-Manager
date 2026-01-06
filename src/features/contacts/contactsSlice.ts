import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Contact } from "./types";
import { SAMPLE_CONTACTS } from "./constantData";

interface ContactsState {
  list: Contact[];
}

const loadContactsFromStorage = (): Contact[] => {
  try {
    const stored = localStorage.getItem("contacts");
    if (stored) {
      const parsed = JSON.parse(stored);
      // Return sample data if localStorage is empty and save it
      if (parsed.length === 0) {
        saveContactsToStorage(SAMPLE_CONTACTS);
        return SAMPLE_CONTACTS;
      }
      return parsed;
    }
  } catch (error) {
    console.error("Error loading contacts from localStorage:", error);
  }
  // Save and return sample data on first load
  saveContactsToStorage(SAMPLE_CONTACTS);
  return SAMPLE_CONTACTS;
};

const saveContactsToStorage = (contacts: Contact[]): void => {
  try {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  } catch (error) {
    console.error("Error saving contacts to localStorage:", error);
  }
};

const initialState: ContactsState = {
  list: loadContactsFromStorage(),
};

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    addContact(state, action: PayloadAction<Contact>) {
      state.list.push(action.payload);
      saveContactsToStorage(state.list);
    },
    updateContact(state, action: PayloadAction<Contact>) {
      const index = state.list.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
        saveContactsToStorage(state.list);
      }
    },
    deleteContact(state, action: PayloadAction<string>) {
      state.list = state.list.filter((c) => c.id !== action.payload);
      saveContactsToStorage(state.list);
    },
    bulkDelete(state, action: PayloadAction<string[]>) {
      state.list = state.list.filter((c) => !action.payload.includes(c.id));
      saveContactsToStorage(state.list);
    },
  },
});

export const { addContact, updateContact, deleteContact, bulkDelete } = contactsSlice.actions;
export default contactsSlice.reducer;
