import { createSlice } from '@reduxjs/toolkit';

const notesSlice = createSlice({
  name: 'notes',
  initialState: {
    notes: [],
  },
  reducers: {
    setNotes(state, action) {
      state.notes = action.payload;
    },
    addNote(state, action) {
      state.notes.unshift(action.payload);
    },
    updateNote(state, action) {
      const { id, changes } = action.payload;
      const index = state.notes.findIndex((n) => n.id === id);
      if (index !== -1) {
        state.notes[index] = { ...state.notes[index], ...changes };
      }
    },
    deleteNote(state, action) {
      state.notes = state.notes.filter((n) => n.id !== action.payload);
    },
    clearNotes(state) {
      state.notes = [];
    },
  },
});

export const {
  setNotes,
  addNote,
  updateNote,
  deleteNote,
  clearNotes,
} = notesSlice.actions;

export const selectAllNotes = (state) => state.notes.notes;
export const selectNoteById = (id) => (state) =>
  state.notes.notes.find((n) => n.id === id);

export default notesSlice.reducer;
