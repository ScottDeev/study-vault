import { useState, useEffect, useLayoutEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

import { useAppDispatch, useAppSelector } from '../store';
import {
  addArticle,
  updateArticle,
  deleteArticle,
  selectArticleById,
} from '../store/articlesSlice';
import { setTags, addTag, selectAllTags } from '../store/tagsSlice';
import {
  insertArticle,
  updateArticle as updateArticleInDb,
  deleteArticle as deleteArticleInDb,
} from '../services/articleService';
import {
  getAllTags,
  insertTag,
  getTagsForArticle,
  attachTagToArticle,
  detachTagFromArticle,
} from '../services/tagService';

import ArticleForm from '../components/ManageArticle/ArticleForm';
import IconButton from '../components/UI/IconButton';

export default function AddEditArticleScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const { articleId } = route.params ?? {};
  const isEditing = !!articleId;

  const dispatch = useAppDispatch();
  const article = useAppSelector(selectArticleById(articleId));
  const allTags = useAppSelector(selectAllTags);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedTagIds, setSelectedTagIds] = useState([]);
  const [originalTagIds, setOriginalTagIds] = useState([]);

  useEffect(() => {
    getAllTags().then((tags) => dispatch(setTags(tags)));
  }, [dispatch]);

  useEffect(() => {
    if (!isEditing) return;
    getTagsForArticle(articleId).then((tags) => {
      const ids = tags.map((t) => t.id);
      setSelectedTagIds(ids);
      setOriginalTagIds(ids);
    });
  }, [articleId, isEditing]);

  useLayoutEffect(() => {
    if (!isEditing) return;
    navigation.setOptions({
      headerRight: () => (
        <IconButton icon="trash-outline" color="#FFFFFF" onPress={handleDelete} />
      ),
    });
  }, [navigation, isEditing]);

  async function handleCreateTag(name) {
    const saved = await insertTag(name);
    dispatch(addTag(saved));
    return saved;
  }

  async function handleSubmit(data) {
    setIsSubmitting(true);
    try {
      let savedArticleId = articleId;

      if (isEditing) {
        const updated = await updateArticleInDb(articleId, data);
        dispatch(updateArticle({ id: articleId, changes: updated }));
      } else {
        const saved = await insertArticle(data);
        dispatch(addArticle(saved));
        savedArticleId = saved.id;
      }

      const toAttach = selectedTagIds.filter((id) => !originalTagIds.includes(id));
      const toDetach = originalTagIds.filter((id) => !selectedTagIds.includes(id));

      await Promise.all([
        ...toAttach.map((tagId) => attachTagToArticle(savedArticleId, tagId)),
        ...toDetach.map((tagId) => detachTagFromArticle(savedArticleId, tagId)),
      ]);

      navigation.goBack();
    } catch (err) {
      console.error('Failed to save article:', err);
      Alert.alert('Error', 'Could not save the article. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleDelete() {
    Alert.alert(
      'Delete Article',
      'This will also delete all highlights and notes for this article. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteArticleInDb(articleId);
              dispatch(deleteArticle(articleId));
              navigation.goBack();
            } catch (err) {
              console.error('Failed to delete article:', err);
              Alert.alert('Error', 'Could not delete the article.');
            }
          },
        },
      ],
    );
  }

  return (
    <ArticleForm
      defaultValues={isEditing ? article : {}}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      allTags={allTags}
      selectedTagIds={selectedTagIds}
      onTagsChange={setSelectedTagIds}
      onCreateTag={handleCreateTag}
    />
  );
}
