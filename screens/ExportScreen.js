import { useEffect, useLayoutEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { File, Paths } from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import { useAppSelector } from '../store';
import { selectArticleById } from '../store/articlesSlice';
import { getHighlightsByArticle } from '../services/highlightService';
import { getNotesByArticle } from '../services/noteService';

import { buildMarkdown, buildPlainText, buildHtml } from '../util/exportUtil';
import Button from '../components/UI/Button';

export default function ExportScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { articleId } = route.params;

  const article = useAppSelector(selectArticleById(articleId));

  const [highlights, setHighlights] = useState([]);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({ title: 'Export Article' });
  }, [navigation]);

  useEffect(() => {
    async function loadData() {
      try {
        const [hl, nt] = await Promise.all([
          getHighlightsByArticle(articleId),
          getNotesByArticle(articleId),
        ]);
        setHighlights(hl);
        setNotes(nt);
      } catch (err) {
        console.error('Failed to load export data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [articleId]);

  async function handleExport(format) {
    if (!article || exporting) return;
    setExporting(true);
    try {
      const isMarkdown = format === 'md';
      const content = isMarkdown
        ? buildMarkdown(article, highlights, notes)
        : buildPlainText(article, highlights, notes);

      const safeTitle = article.title
        .replace(/[^a-z0-9]/gi, '_')
        .toLowerCase()
        .slice(0, 40);
      const filename = `${safeTitle}.${format}`;

      const file = new File(Paths.cache, filename);
      file.write(content);

      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(file.uri, {
          mimeType: isMarkdown ? 'text/markdown' : 'text/plain',
          dialogTitle: `Export "${article.title}"`,
          UTI: isMarkdown ? 'net.daringfireball.markdown' : 'public.plain-text',
        });
      }
    } catch (err) {
      console.error('Export failed:', err);
    } finally {
      setExporting(false);
    }
  }

  async function handleExportPdf() {
    if (!article || exporting) return;
    setExporting(true);
    try {
      const html = buildHtml(article, highlights, notes);
      const { uri } = await Print.printToFileAsync({ html });

      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: `Export "${article.title}"`,
          UTI: 'com.adobe.pdf',
        });
      }
    } catch (err) {
      console.error('PDF export failed:', err);
    } finally {
      setExporting(false);
    }
  }

  if (!article) {
    return (
      <View className="flex-1 items-center justify-center bg-background dark:bg-background-dark">
        <Text className="text-text-muted dark:text-text-muted-dark">Article not found.</Text>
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

  const previewText = buildMarkdown(article, highlights, notes);

  return (
    <View className="flex-1 bg-background dark:bg-background-dark">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 8 }}
      >
        <Text className="text-xs font-semibold text-text-muted dark:text-text-muted-dark uppercase mb-2 tracking-wider">
          Preview (Markdown)
        </Text>
        <View className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-xl p-4">
          <Text
            className="text-xs text-text-secondary dark:text-text-secondary-dark leading-relaxed"
            selectable
          >
            {previewText}
          </Text>
        </View>
      </ScrollView>

      <View className="px-4 pb-8 pt-3 gap-y-3 border-t border-border dark:border-border-dark bg-background dark:bg-background-dark">
        {exporting ? (
          <View className="items-center py-3">
            <ActivityIndicator color="#6366F1" />
            <Text className="mt-2 text-sm text-text-secondary dark:text-text-secondary-dark">Preparing file…</Text>
          </View>
        ) : (
          <>
            <Button
              title="Export as PDF"
              onPress={handleExportPdf}
            />
            <Button
              title="Export as Markdown"
              variant="secondary"
              onPress={() => handleExport('md')}
            />
            <Button
              title="Export as Plain Text"
              variant="secondary"
              onPress={() => handleExport('txt')}
            />
          </>
        )}
      </View>
    </View>
  );
}
