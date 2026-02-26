import { useState } from "react";
import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TagPicker({
  tags = [],
  selectedIds = [],
  onChange,
  onCreateTag,
}) {
  const [newTagName, setNewTagName] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  function toggleTag(id) {
    if (selectedIds.includes(id)) {
      onChange?.(selectedIds.filter((sid) => sid !== id));
    } else {
      onChange?.([...selectedIds, id]);
    }
  }

  async function handleCreate() {
    const trimmed = newTagName.trim();
    if (!trimmed) return;
    if (trimmed.length > 30) {
      Alert.alert("Too long", "Tag name must be 30 characters or fewer.");
      return;
    }

    setIsCreating(true);
    try {
      const created = await onCreateTag?.(trimmed);
      if (created) {
        onChange?.([...selectedIds, created.id]);
      }
      setNewTagName("");
    } catch (err) {
      Alert.alert("Error", "Could not create tag. It may already exist.");
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <View>
      <View className="flex-row items-center mb-3 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg overflow-hidden">
        <TextInput
          className="flex-1 px-3 py-2 text-sm text-text-primary dark:text-text-primary-dark"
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
          className="px-3 py-2 bg-primary-500 active:bg-primary-700 disabled:opacity-40"
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
        </Pressable>
      </View>

      {tags.length === 0 ? (
        <Text className="text-sm text-text-muted dark:text-text-muted-dark text-center py-4">
          No tags yet. Create one above.
        </Text>
      ) : (
        tags.map((tag) => {
          const isSelected = selectedIds.includes(tag.id);
          return (
            <Pressable
              key={tag.id}
              onPress={() => toggleTag(tag.id)}
              className="flex-row items-center py-2 px-1 border-b border-divider dark:border-divider-dark active:opacity-70"
            >
              <Ionicons
                name={isSelected ? "checkbox" : "square-outline"}
                size={20}
                color={isSelected ? "#4F46E5" : "#9CA3AF"}
              />
              <Text className="ml-3 text-sm text-text-primary dark:text-text-primary-dark flex-1">
                {tag.name}
              </Text>
            </Pressable>
          );
        })
      )}
    </View>
  );
}
