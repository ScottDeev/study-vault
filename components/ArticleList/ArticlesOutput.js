import ArticlesList from './ArticlesList';
import EmptyState from '../UI/EmptyState';

export default function ArticlesOutput({ articles, articleTagsMap = {}, onDeleteArticle }) {
  if (!articles || articles.length === 0) {
    return (
      <EmptyState
        icon="book-outline"
        title="No articles yet"
        message="Tap + to save your first research article."
      />
    );
  }

  return (
    <ArticlesList
      articles={articles}
      articleTagsMap={articleTagsMap}
      onDeleteArticle={onDeleteArticle}
    />
  );
}
