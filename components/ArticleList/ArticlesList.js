import { memo, useCallback } from 'react';
import { FlatList } from 'react-native';
import ArticleItem from './ArticleItem';

function ArticlesList({ articles, articleTagsMap = {}, onDeleteArticle }) {
  const renderItem = useCallback(
    ({ item }) => (
      <ArticleItem
        article={item}
        tags={articleTagsMap[item.id] ?? []}
        onDelete={onDeleteArticle}
      />
    ),
    [articleTagsMap, onDeleteArticle],
  );

  const keyExtractor = useCallback((item) => item.id.toString(), []);

  return (
    <FlatList
      data={articles}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      contentContainerStyle={{ paddingVertical: 12 }}
      showsVerticalScrollIndicator={false}
      removeClippedSubviews
    />
  );
}

export default memo(ArticlesList);
