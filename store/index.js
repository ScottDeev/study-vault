import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

import articlesReducer from './articlesSlice';
import highlightsReducer from './highlightsSlice';
import notesReducer from './notesSlice';
import tagsReducer from './tagsSlice';

export const store = configureStore({
  reducer: {
    articles:   articlesReducer,
    highlights: highlightsReducer,
    notes:      notesReducer,
    tags:       tagsReducer,
  },
});

export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
