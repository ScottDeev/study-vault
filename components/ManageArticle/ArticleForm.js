import {
  ScrollView,
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useHeaderHeight } from "@react-navigation/elements";

import { articleSchema } from "../../util/validators";
import Input from "./Input";
import Button from "../UI/Button";
import TagPicker from "../Tags/TagPicker";
import TagBadge from "../Tags/TagBadge";

export default function ArticleForm({
  defaultValues = {},
  onSubmit,
  isSubmitting = false,
  allTags = [],
  selectedTagIds = [],
  onTagsChange,
  onCreateTag,
}) {
  const headerHeight = useHeaderHeight();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: defaultValues.title ?? "",
      authors: defaultValues.authors ?? "",
      year: defaultValues.year ? String(defaultValues.year) : "",
      journal: defaultValues.journal ?? "",
      link: defaultValues.link ?? "",
      abstract: defaultValues.abstract ?? "",
    },
  });

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        className="flex-1 bg-background dark:bg-background-dark"
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <Controller
          control={control}
          name="title"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Title *"
              value={value}
              onChangeText={onChange}
              error={errors.title?.message}
              placeholder="e.g. Attention Is All You Need"
              returnKeyType="next"
            />
          )}
        />

        <Controller
          control={control}
          name="authors"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Authors"
              value={value}
              onChangeText={onChange}
              error={errors.authors?.message}
              placeholder="e.g. Vaswani et al."
              returnKeyType="next"
            />
          )}
        />

        <Controller
          control={control}
          name="year"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Year"
              value={value}
              onChangeText={onChange}
              error={errors.year?.message}
              placeholder="e.g. 2017"
              keyboardType="numeric"
              maxLength={4}
              returnKeyType="next"
            />
          )}
        />

        <Controller
          control={control}
          name="journal"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Journal / Conference"
              value={value}
              onChangeText={onChange}
              error={errors.journal?.message}
              placeholder="e.g. NeurIPS 2017"
              returnKeyType="next"
            />
          )}
        />

        <Controller
          control={control}
          name="link"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Link"
              value={value}
              onChangeText={onChange}
              error={errors.link?.message}
              placeholder="https://arxiv.org/abs/..."
              keyboardType="url"
              autoCapitalize="none"
              returnKeyType="next"
            />
          )}
        />

        <Controller
          control={control}
          name="abstract"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Abstract"
              value={value}
              onChangeText={onChange}
              error={errors.abstract?.message}
              placeholder="Paste or type the abstract..."
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              style={{ minHeight: 120 }}
            />
          )}
        />

        <View className="mb-4">
          <Text className="mb-2 text-sm font-medium text-text-secondary dark:text-text-secondary-dark">
            Tags
          </Text>

          {selectedTagIds.length > 0 && (
            <View className="flex-row flex-wrap mb-3">
              {allTags
                .filter((t) => selectedTagIds.includes(t.id))
                .map((t) => (
                  <TagBadge
                    key={t.id}
                    tag={t}
                    onRemove={(id) =>
                      onTagsChange?.(selectedTagIds.filter((sid) => sid !== id))
                    }
                  />
                ))}
            </View>
          )}

          <TagPicker
            tags={allTags}
            selectedIds={selectedTagIds}
            onChange={onTagsChange}
            onCreateTag={onCreateTag}
          />
        </View>

        <View className="mt-2">
          <Button
            title={isSubmitting ? "Saving..." : "Save Article"}
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
