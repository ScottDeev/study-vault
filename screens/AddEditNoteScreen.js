import { useState, useLayoutEffect } from "react";
import { View, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useAppDispatch, useAppSelector } from "../store";
import {
  addNote,
  updateNote,
  deleteNote,
  selectNoteById,
} from "../store/notesSlice";
import {
  insertNote,
  updateNote as updateNoteInDb,
  deleteNote as deleteNoteInDb,
} from "../services/noteService";
import { noteSchema } from "../util/validators";

import Input from "../components/ManageArticle/Input";
import Button from "../components/UI/Button";
import IconButton from "../components/UI/IconButton";

export default function AddEditNoteScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const { articleId, noteId } = route.params ?? {};
  const isEditing = !!noteId;

  const dispatch = useAppDispatch();
  const note = useAppSelector(selectNoteById(noteId));

  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      content: isEditing ? (note?.content ?? "") : "",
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
        const updated = await updateNoteInDb(noteId, data);
        dispatch(updateNote({ id: noteId, changes: updated }));
      } else {
        const saved = await insertNote({ ...data, articleId });
        dispatch(addNote(saved));
      }
      navigation.goBack();
    } catch (err) {
      console.error("Failed to save note:", err);
      Alert.alert("Error", "Could not save the note. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleDelete() {
    Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteNoteInDb(noteId);
            dispatch(deleteNote(noteId));
            navigation.goBack();
          } catch (err) {
            console.error("Failed to delete note:", err);
            Alert.alert("Error", "Could not delete the note.");
          }
        },
      },
    ]);
  }

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View className="flex-1 bg-background dark:bg-background-dark px-4 pt-4 pb-8">
        <Controller
          control={control}
          name="content"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Note"
              placeholder="Write your thoughts, summary, or analysis…"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.content?.message}
              multiline
              textAlignVertical="top"
              style={{ flex: 1, minHeight: 200 }}
            />
          )}
        />

        <Button
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          title={
            isSubmitting ? "Saving…" : isEditing ? "Update Note" : "Add Note"
          }
        />
      </View>
    </KeyboardAvoidingView>
  );
}
