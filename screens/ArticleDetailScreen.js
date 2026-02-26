import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  View,
  Text,
  ScrollView,
  Linking,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import {
  useNavigation,
  useRoute,
  useFocusEffect,
} from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { useAppDispatch, useAppSelector } from "../store";
import { selectArticleById } from "../store/articlesSlice";
import { setHighlights, selectAllHighlights } from "../store/highlightsSlice";
import { setNotes, selectAllNotes } from "../store/notesSlice";
import { getHighlightsByArticle } from "../services/highlightService";
import { getNotesByArticle } from "../services/noteService";
import { getTagsForArticle } from "../services/tagService";

import IconButton from "../components/UI/IconButton";
import HighlightItem from "../components/ArticleDetail/HighlightItem";
import NoteItem from "../components/ArticleDetail/NoteItem";
import TagBadge from "../components/Tags/TagBadge";
import { deleteHighlight } from "../store/highlightsSlice";
import { deleteHighlight as deleteHighlightInDb } from "../services/highlightService";

export default function ArticleDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const { articleId } = route.params;

  const dispatch = useAppDispatch();
  const article = useAppSelector(selectArticleById(articleId));
  const highlights = useAppSelector(selectAllHighlights);
  const notes = useAppSelector(selectAllNotes);
  const [articleTags, setArticleTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const initialLoadDone = useRef(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [hl, nt, tg] = await Promise.all([
          getHighlightsByArticle(articleId),
          getNotesByArticle(articleId),
          getTagsForArticle(articleId),
        ]);
        dispatch(setHighlights(hl));
        dispatch(setNotes(nt));
        setArticleTags(tg);
        initialLoadDone.current = true;
      } catch (err) {
        console.error("Failed to load article data:", err);
        Alert.alert("Error", "Could not load article data. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [articleId, dispatch]);

  useFocusEffect(
    useCallback(() => {
      if (!initialLoadDone.current) return;
      getTagsForArticle(articleId)
        .then(setArticleTags)
        .catch(() => {});
    }, [articleId]),
  );

  useLayoutEffect(() => {
    navigation.setOptions({
      title: article?.title ?? "Article",
      headerRight: () => (
        <View style={{ flexDirection: "row" }}>
          <IconButton
            icon="share-outline"
            color="#FFFFFF"
            onPress={() => navigation.navigate("Export", { articleId })}
          />
          <IconButton
            icon="create-outline"
            color="#FFFFFF"
            onPress={() => navigation.navigate("AddEditArticle", { articleId })}
          />
        </View>
      ),
    });
  }, [navigation, article, articleId]);

  function handleEditHighlight(highlight) {
    navigation.navigate("AddEditHighlight", {
      articleId,
      highlightId: highlight.id,
    });
  }

  async function handleDeleteHighlight(highlightId) {
    try {
      await deleteHighlightInDb(highlightId);
      dispatch(deleteHighlight(highlightId));
    } catch (err) {
      console.error("Failed to delete highlight:", err);
      Alert.alert("Error", "Could not delete the highlight.");
    }
  }

  if (!article) {
    return (
      <View className="flex-1 items-center justify-center bg-background dark:bg-background-dark">
        <Text className="text-text-muted dark:text-text-muted-dark">
          Article not found.
        </Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-background dark:bg-background-dark">
        <ActivityIndicator size="large" color="#6366F1" />
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-background dark:bg-background-dark"
      contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
    >
      <Text className="text-2xl font-bold text-text-primary dark:text-text-primary-dark mb-2">
        {article.title}
      </Text>

      <MetaRow icon="person-outline" value={article.authors} />
      <MetaRow
        icon="calendar-outline"
        value={article.year != null ? String(article.year) : null}
      />
      <MetaRow icon="library-outline" value={article.journal} />

      {articleTags.length > 0 && (
        <View className="flex-row flex-wrap mb-2">
          {articleTags.map((tag) => (
            <TagBadge key={tag.id} tag={tag} />
          ))}
        </View>
      )}

      {!!article.link && (
        <Pressable
          className="flex-row items-center mb-2"
          onPress={() => Linking.openURL(article.link)}
        >
          <Ionicons name="link-outline" size={16} color="#6366F1" />
          <Text
            className="ml-2 text-sm text-primary-500 dark:text-primary-400 underline"
            numberOfLines={1}
          >
            {article.link}
          </Text>
        </Pressable>
      )}

      {!!article.abstract && (
        <View className="mt-4">
          <SectionHeader title="Abstract" />
          <Text className="text-sm text-text-secondary dark:text-text-secondary-dark leading-relaxed">
            {article.abstract}
          </Text>
        </View>
      )}

      <View className="mt-6">
        <SectionHeader
          title="Highlights"
          onAdd={() => navigation.navigate("AddEditHighlight", { articleId })}
        />
        {highlights.length === 0 ? (
          <EmptySection message="No highlights yet." />
        ) : (
          highlights.map((h) => (
            <HighlightItem
              key={h.id}
              highlight={h}
              onEdit={handleEditHighlight}
              onDelete={handleDeleteHighlight}
            />
          ))
        )}
      </View>

      <View className="mt-6">
        <SectionHeader
          title="Notes"
          onAdd={() => navigation.navigate("AddEditNote", { articleId })}
        />
        {notes.length === 0 ? (
          <EmptySection message="No notes yet." />
        ) : (
          notes.map((n) => <NoteItem key={n.id} note={n} />)
        )}
      </View>
    </ScrollView>
  );
}

function SectionHeader({ title, onAdd }) {
  return (
    <View className="flex-row items-center justify-between mb-2 pb-1 border-b border-border dark:border-border-dark">
      <Text className="text-base font-semibold text-text-primary dark:text-text-primary-dark">
        {title}
      </Text>
      {onAdd && (
        <Pressable
          onPress={onAdd}
          className="flex-row items-center gap-x-1 active:opacity-60"
          hitSlop={8}
        >
          <Ionicons name="add-circle-outline" size={20} color="#4F46E5" />
          <Text className="text-sm text-primary-500 font-medium">Add</Text>
        </Pressable>
      )}
    </View>
  );
}

function MetaRow({ icon, value }) {
  if (!value) return null;
  return (
    <View className="flex-row items-center mb-2">
      <Ionicons name={icon} size={15} color="#6B7280" />
      <Text className="ml-2 text-sm text-text-secondary dark:text-text-secondary-dark">
        {value}
      </Text>
    </View>
  );
}

function EmptySection({ message }) {
  return (
    <View className="bg-surface dark:bg-surface-dark rounded-lg px-4 py-5 items-center border border-border dark:border-border-dark">
      <Text className="text-sm text-text-muted dark:text-text-muted-dark">
        {message}
      </Text>
    </View>
  );
}
