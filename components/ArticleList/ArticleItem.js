import { memo, useCallback } from 'react';
import { Pressable, View, Text, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Shadows } from '../../constants/styles';
import TagBadge from '../Tags/TagBadge';

function ArticleItem({ article, tags = [], onDelete }) {
  const navigation = useNavigation();

  const handlePress = useCallback(() => {
    navigation.navigate('ArticleDetail', { articleId: article.id });
  }, [navigation, article.id]);

  const handleLongPress = useCallback(() => {
    Alert.alert(article.title, null, [
      {
        text: 'Edit',
        onPress: () => navigation.navigate('AddEditArticle', { articleId: article.id }),
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () =>
          Alert.alert(
            'Delete Article',
            'This will also delete all highlights and notes. Continue?',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Delete', style: 'destructive', onPress: () => onDelete?.(article.id) },
            ],
          ),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  }, [navigation, article.id, article.title, onDelete]);

  return (
    <Pressable
      onPress={handlePress}
      onLongPress={handleLongPress}
      delayLongPress={300}
      className="bg-surface dark:bg-surface-dark mx-4 mb-3 rounded-xl px-4 py-4 active:opacity-75"
      style={Shadows.sm}
    >
      <Text
        className="text-base font-semibold text-text-primary dark:text-text-primary-dark leading-5"
        numberOfLines={2}
      >
        {article.title}
      </Text>

      {(article.authors || article.year) && (
        <Text className="mt-1 text-sm text-text-secondary dark:text-text-secondary-dark" numberOfLines={1}>
          {[article.authors, article.year].filter(Boolean).join(' · ')}
        </Text>
      )}

      {article.journal && (
        <View className="mt-2 flex-row items-center gap-x-1">
          <Ionicons name="library-outline" size={12} color="#818CF8" />
          <Text className="text-xs text-primary-400 flex-1" numberOfLines={1}>
            {article.journal}
          </Text>
        </View>
      )}

      {tags.length > 0 && (
        <View className="flex-row flex-wrap mt-2">
          {tags.map((tag) => (
            <TagBadge key={tag.id} tag={tag} />
          ))}
        </View>
      )}

      <View className="absolute right-4 top-0 bottom-0 justify-center">
        <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
      </View>
    </Pressable>
  );
}

export default memo(ArticleItem);
