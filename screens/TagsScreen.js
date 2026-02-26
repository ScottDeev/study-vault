import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useAppDispatch, useAppSelector } from '../store';
import { setTags, addTag, deleteTag, selectAllTags } from '../store/tagsSlice';
import {
  getAllTags,
  insertTag,
  deleteTag as deleteTagInDb,
} from '../services/tagService';

export default function TagsScreen() {
  const dispatch = useAppDispatch();
  const tags = useAppSelector(selectAllTags);

  const [newTagName, setNewTagName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    getAllTags().then((data) => dispatch(setTags(data)));
  }, [dispatch]);

  async function handleCreate() {
    const trimmed = newTagName.trim();
    if (!trimmed) return;
    if (trimmed.length > 30) {
      Alert.alert('Too long', 'Tag name must be 30 characters or fewer.');
      return;
    }

    setIsCreating(true);
    try {
      const saved = await insertTag(trimmed);
      dispatch(addTag(saved));
      setNewTagName('');
    } catch (err) {
      Alert.alert('Error', 'Could not create tag. It may already exist.');
    } finally {
      setIsCreating(false);
    }
  }

  function handleDelete(tag) {
    Alert.alert(
      'Delete Tag',
      `Delete "${tag.name}"? It will be removed from all articles.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTagInDb(tag.id);
              dispatch(deleteTag(tag.id));
            } catch (err) {
              Alert.alert('Error', 'Could not delete the tag.');
            }
          },
        },
      ],
    );
  }

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View className="flex-1 bg-background dark:bg-background-dark">

        <View className="flex-row items-center mx-4 mt-4 mb-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg overflow-hidden">
          <TextInput
            className="flex-1 px-4 py-3 text-sm text-text-primary dark:text-text-primary-dark"
            placeholder="New tag name…"
            placeholderTextColor="#9CA3AF"
            value={newTagName}
            onChangeText={setNewTagName}
            maxLength={30}
            returnKeyType="done"
            onSubmitEditing={handleCreate}
          />
          <Pressable
            onPress={handleCreate}
            disabled={isCreating || !newTagName.trim()}
            className="px-4 py-3 bg-primary-500 active:bg-primary-700"
            style={(!newTagName.trim() || isCreating) ? { opacity: 0.4 } : undefined}
          >
            {isCreating
              ? <ActivityIndicator size="small" color="#FFFFFF" />
              : <Ionicons name="add" size={22} color="#FFFFFF" />
            }
          </Pressable>
        </View>

        <Text className="mx-4 mb-2 text-xs text-text-muted dark:text-text-muted-dark">
          {tags.length} {tags.length === 1 ? 'tag' : 'tags'}
        </Text>

        <FlatList
          data={tags}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
          ListEmptyComponent={
            <View className="items-center py-16">
              <Ionicons name="pricetag-outline" size={48} color="#9CA3AF" />
              <Text className="mt-3 text-base font-semibold text-text-secondary dark:text-text-secondary-dark">
                No tags yet
              </Text>
              <Text className="mt-1 text-sm text-text-muted dark:text-text-muted-dark text-center">
                Create a tag above to start organising your articles.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View className="flex-row items-center justify-between bg-surface dark:bg-surface-dark rounded-lg px-4 py-3 mb-2 border border-border dark:border-border-dark">
              <View className="flex-row items-center gap-x-2">
                <Ionicons name="pricetag-outline" size={16} color="#818CF8" />
                <Text className="text-sm text-text-primary dark:text-text-primary-dark">{item.name}</Text>
              </View>
              <Pressable
                onPress={() => handleDelete(item)}
                hitSlop={8}
                className="active:opacity-60"
              >
                <Ionicons name="trash-outline" size={18} color="#DC2626" />
              </Pressable>
            </View>
          )}
        />
      </View>
    </KeyboardAvoidingView>
  );
}
