import { createSlice } from '@reduxjs/toolkit';

const articlesSlice = createSlice({
  name: 'articles',
  initialState: {
    articles: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    setArticles(state, action) {
      state.articles = action.payload;
      state.status = 'succeeded';
    },
    addArticle(state, action) {
      state.articles.unshift(action.payload);
    },
    updateArticle(state, action) {
      const { id, changes } = action.payload;
      const index = state.articles.findIndex((a) => a.id === id);
      if (index !== -1) {
        state.articles[index] = { ...state.articles[index], ...changes };
      }
    },
    deleteArticle(state, action) {
      state.articles = state.articles.filter((a) => a.id !== action.payload);
    },
    setStatus(state, action) {
      state.status = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
      state.status = 'failed';
    },
  },
});

export const {
  setArticles,
  addArticle,
  updateArticle,
  deleteArticle,
  setStatus,
  setError,
} = articlesSlice.actions;

export const selectAllArticles = (state) => state.articles.articles;
export const selectArticleById = (id) => (state) =>
  state.articles.articles.find((a) => a.id === id);
export const selectArticlesStatus = (state) => state.articles.status;
export const selectArticlesError = (state) => state.articles.error;

export default articlesSlice.reducer;
