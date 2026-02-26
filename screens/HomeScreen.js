import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

import { useAppDispatch, useAppSelector } from "../store";
import {
  setArticles,
  setStatus,
  selectAllArticles,
  selectArticlesStatus,
  deleteArticle,
} from "../store/articlesSlice";
import { setTags, selectAllTags } from "../store/tagsSlice";
import {
  getAllArticles,
  deleteArticle as deleteArticleInDb,
} from "../services/articleService";
import { getAllTags, getAllArticleTags } from "../services/tagService";
import { getAllHighlights } from "../services/highlightService";
import { getAllNotes } from "../services/noteService";

import { searchArticles } from "../util/searchUtil";

import ArticlesOutput from "../components/ArticleList/ArticlesOutput";
import LoadingOverlay from "../components/UI/LoadingOverlay";
import EmptyState from "../components/UI/EmptyState";
import IconButton from "../components/UI/IconButton";
import SearchBar from "../components/Search/SearchBar";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();

  const articles = useAppSelector(selectAllArticles);
  const allTags = useAppSelector(selectAllTags);
  const status = useAppSelector(selectArticlesStatus);

  const initialLoadDone = useRef(false);

  const [selectedTagId, setSelectedTagId] = useState(null);
  const [articleTagsMap, setArticleTagsMap] = useState({});

  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [allHighlights, setAllHighlights] = useState([]);
  const [allNotes, setAllNotes] = useState([]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <IconButton
          icon="add"
          onPress={() => navigation.navigate("AddEditArticle")}
        />
      ),
      headerLeft: () => (
        <IconButton
          icon={searchVisible ? "close-outline" : "search-outline"}
          onPress={() => {
            setSearchVisible((v) => !v);
            setSearchQuery("");
          }}
        />
      ),
    });
  }, [navigation, searchVisible]);

  useEffect(() => {
    async function loadData() {
      dispatch(setStatus("loading"));
      try {
        const [data, tags, articleTags, highlights, notes] = await Promise.all([
          getAllArticles(),
          getAllTags(),
          getAllArticleTags(),
          getAllHighlights(),
          getAllNotes(),
        ]);

        dispatch(setArticles(data));
        dispatch(setTags(tags));
        setAllHighlights(highlights);
        setAllNotes(notes);

        const map = {};
        for (const row of articleTags) {
          if (!map[row.articleId]) map[row.articleId] = [];
          map[row.articleId].push({ id: row.tagId, name: row.name });
        }
        setArticleTagsMap(map);
        initialLoadDone.current = true;
      } catch (err) {
        console.error("Failed to load articles:", err);
        dispatch(setStatus("failed"));
      }
    }
    loadData();
  }, [dispatch]);

  useFocusEffect(
    useCallback(() => {
      if (!initialLoadDone.current) return;
      async function refreshLocal() {
        try {
          const [articleTags, highlights, notes] = await Promise.all([
            getAllArticleTags(),
            getAllHighlights(),
            getAllNotes(),
          ]);
          const map = {};
          for (const row of articleTags) {
            if (!map[row.articleId]) map[row.articleId] = [];
            map[row.articleId].push({ id: row.tagId, name: row.name });
          }
          setArticleTagsMap(map);
          setAllHighlights(highlights);
          setAllNotes(notes);
        } catch (err) {
          console.error("Failed to refresh tag associations:", err);
        }
      }
      refreshLocal();
    }, []),
  );

  const handleDeleteArticle = useCallback(
    async (articleId) => {
      try {
        await deleteArticleInDb(articleId);
        dispatch(deleteArticle(articleId));
        setArticleTagsMap((prev) => {
          const next = { ...prev };
          delete next[articleId];
          return next;
        });
        setAllHighlights((prev) =>
          prev.filter((h) => h.articleId !== articleId),
        );
        setAllNotes((prev) => prev.filter((n) => n.articleId !== articleId));
      } catch (err) {
        console.error("Failed to delete article:", err);
      }
    },
    [dispatch],
  );

  const filteredArticles = useMemo(() => {
    let base = articles;

    if (selectedTagId) {
      base = base.filter((a) =>
        (articleTagsMap[a.id] ?? []).some((t) => t.id === selectedTagId),
      );
    }

    if (searchQuery.trim()) {
      return searchArticles(searchQuery, base, allHighlights, allNotes);
    }

    return base;
  }, [
    articles,
    selectedTagId,
    articleTagsMap,
    searchQuery,
    allHighlights,
    allNotes,
  ]);

  if (status === "loading") {
    return <LoadingOverlay message="Loading articles..." />;
  }

  if (status === "failed") {
    return (
      <EmptyState
        icon="alert-circle-outline"
        title="Could not load articles"
        message="Something went wrong. Please restart the app."
      />
    );
  }

  const isSearching = searchQuery.trim().length > 0;
  const noSearchResults = isSearching && filteredArticles.length === 0;

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-background-dark">
      <View>
        {searchVisible && <SearchBar onSearch={setSearchQuery} autoFocus />}

        {!isSearching && allTags.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingVertical: 10,
            }}
            className="border-b border-border dark:border-border-dark flex-grow-0"
          >
            <FilterChip
              label="All"
              active={selectedTagId === null}
              onPress={() => setSelectedTagId(null)}
            />
            {allTags.map((tag) => (
              <FilterChip
                key={tag.id}
                label={tag.name}
                active={selectedTagId === tag.id}
                onPress={() =>
                  setSelectedTagId(selectedTagId === tag.id ? null : tag.id)
                }
              />
            ))}
          </ScrollView>
        )}

        {noSearchResults ? (
          <EmptyState
            icon="search-outline"
            title="No results"
            message={`Nothing matched "${searchQuery}". Try different keywords.`}
          />
        ) : (
          <ArticlesOutput
            articles={filteredArticles}
            articleTagsMap={articleTagsMap}
            onDeleteArticle={handleDeleteArticle}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

function FilterChip({ label, active, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      className={[
        "mr-2 px-3 py-1 rounded-full border",
        active
          ? "bg-primary-500 border-primary-500"
          : "bg-surface dark:bg-surface-dark border-border dark:border-border-dark",
      ].join(" ")}
    >
      <Text
        className={[
          "text-xs font-medium",
          active
            ? "text-white"
            : "text-text-secondary dark:text-text-secondary-dark",
        ].join(" ")}
      >
        {label}
      </Text>
    </Pressable>
  );
}
