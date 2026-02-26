import { useState, useLayoutEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useAppDispatch, useAppSelector } from "../store";
import {
  addHighlight,
  updateHighlight,
  deleteHighlight,
  selectHighlightById,
} from "../store/highlightsSlice";
import {
  insertHighlight,
  updateHighlight as updateHighlightInDb,
  deleteHighlight as deleteHighlightInDb,
} from "../services/highlightService";
import { highlightSchema } from "../util/validators";

import Input from "../components/ManageArticle/Input";
import ColorPicker from "../components/UI/ColorPicker";
import Button from "../components/UI/Button";
import IconButton from "../components/UI/IconButton";

export default function AddEditHighlightScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const { articleId, highlightId } = route.params ?? {};
  const isEditing = !!highlightId;

  const dispatch = useAppDispatch();
  const highlight = useAppSelector(selectHighlightById(highlightId));

  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(highlightSchema),
    defaultValues: {
      text: isEditing ? (highlight?.text ?? "") : "",
      page: isEditing && highlight?.page != null ? String(highlight.page) : "",
      color: isEditing ? (highlight?.color ?? "yellow") : "yellow",
    },
  });

  useLayoutEffect(() => {
    if (!isEditing) return;
    navigation.setOptions({
      headerRight: () => (
        <IconButton
          icon="trash-outline"
          color="#FFFFFF"
          onPress={handleDelete}
        />
      ),
    });
  }, [navigation, isEditing]);

  async function onSubmit(data) {
    setIsSubmitting(true);
    try {
      if (isEditing) {
        const updated = await updateHighlightInDb(highlightId, data);
        dispatch(updateHighlight({ id: highlightId, changes: updated }));
      } else {
        const saved = await insertHighlight({ ...data, articleId });
        dispatch(addHighlight(saved));
      }
      navigation.goBack();
    } catch (err) {
      console.error("Failed to save highlight:", err);
      Alert.alert("Error", "Could not save the highlight. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleDelete() {
    Alert.alert(
      "Delete Highlight",
      "Are you sure you want to delete this highlight?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteHighlightInDb(highlightId);
              dispatch(deleteHighlight(highlightId));
              navigation.goBack();
            } catch (err) {
              console.error("Failed to delete highlight:", err);
              Alert.alert("Error", "Could not delete the highlight.");
            }
          },
        },
      ],
    );
  }

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        className="flex-1 bg-background dark:bg-background-dark"
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <Controller
          control={control}
          name="text"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Highlight Text"
              placeholder="Paste or type the highlighted passage…"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.text?.message}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              style={{ minHeight: 120 }}
            />
          )}
        />

        <Controller
          control={control}
          name="page"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Page Number (optional)"
              placeholder="e.g. 42"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.page?.message}
              keyboardType="number-pad"
            />
          )}
        />

        <View className="mb-6">
          <Text className="mb-2 text-sm font-medium text-text-secondary dark:text-text-secondary-dark">
            Color
          </Text>
          <Controller
            control={control}
            name="color"
            render={({ field: { onChange, value } }) => (
              <ColorPicker value={value} onChange={onChange} />
            )}
          />
        </View>

        <Button
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          title={
            isSubmitting
              ? "Saving…"
              : isEditing
                ? "Update Highlight"
                : "Add Highlight"
          }
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
