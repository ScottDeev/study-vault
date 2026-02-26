import { createSlice } from '@reduxjs/toolkit';

const tagsSlice = createSlice({
  name: 'tags',
  initialState: {
    tags: [],
  },
  reducers: {
    setTags(state, action) {
      state.tags = action.payload;
    },
    addTag(state, action) {
      state.tags.push(action.payload);
    },
    deleteTag(state, action) {
      state.tags = state.tags.filter((t) => t.id !== action.payload);
    },
  },
});

export const { setTags, addTag, deleteTag } = tagsSlice.actions;

export const selectAllTags = (state) => state.tags.tags;
export const selectTagById = (id) => (state) =>
  state.tags.tags.find((t) => t.id === id);

export default tagsSlice.reducer;
