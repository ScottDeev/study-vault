import { createSlice } from '@reduxjs/toolkit';

const highlightsSlice = createSlice({
  name: 'highlights',
  initialState: {
    highlights: [],
  },
  reducers: {
    setHighlights(state, action) {
      state.highlights = action.payload;
    },
    addHighlight(state, action) {
      state.highlights.unshift(action.payload);
    },
    updateHighlight(state, action) {
      const { id, changes } = action.payload;
      const index = state.highlights.findIndex((h) => h.id === id);
      if (index !== -1) {
        state.highlights[index] = { ...state.highlights[index], ...changes };
      }
    },
    deleteHighlight(state, action) {
      state.highlights = state.highlights.filter((h) => h.id !== action.payload);
    },
    clearHighlights(state) {
      state.highlights = [];
    },
  },
});

export const {
  setHighlights,
  addHighlight,
  updateHighlight,
  deleteHighlight,
  clearHighlights,
} = highlightsSlice.actions;

export const selectAllHighlights = (state) => state.highlights.highlights;
export const selectHighlightById = (id) => (state) =>
  state.highlights.highlights.find((h) => h.id === id);

export default highlightsSlice.reducer;
