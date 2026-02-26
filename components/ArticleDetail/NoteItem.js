import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function NoteItem({ note }) {
  const navigation = useNavigation();

  const formattedDate = new Date(note.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Pressable
      onPress={() =>
        navigation.navigate('AddEditNote', {
          articleId: note.articleId,
          noteId: note.id,
        })
      }
      className="bg-surface dark:bg-surface-dark rounded-lg mb-3 px-4 py-3 border border-border dark:border-border-dark active:opacity-75"
    >
      <Text className="text-sm text-text-primary dark:text-text-primary-dark leading-relaxed">
        {note.content}
      </Text>

      <View className="flex-row items-center justify-between mt-2">
        <View className="flex-row items-center gap-x-1">
          <Ionicons name="time-outline" size={12} color="#9CA3AF" />
          <Text className="text-xs text-text-muted dark:text-text-muted-dark">{formattedDate}</Text>
        </View>
        <Ionicons name="chevron-forward" size={14} color="#9CA3AF" />
      </View>
    </Pressable>
  );
}
