import { View, Text, Pressable, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { highlightBorderClass } from '../../constants/styles';

export default function HighlightItem({ highlight, onEdit, onDelete }) {
  const borderClass = highlightBorderClass[highlight.color] ?? highlightBorderClass.yellow;

  function handleLongPress() {
    Alert.alert(
      'Highlight',
      null,
      [
        { text: 'Edit', onPress: () => onEdit?.(highlight) },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () =>
            Alert.alert(
              'Delete Highlight',
              'Are you sure you want to delete this highlight?',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Delete',
                  style: 'destructive',
                  onPress: () => onDelete?.(highlight.id),
                },
              ],
            ),
        },
        { text: 'Cancel', style: 'cancel' },
      ],
    );
  }

  return (
    <Pressable
      onLongPress={handleLongPress}
      delayLongPress={300}
      className={`bg-surface dark:bg-surface-dark rounded-lg mb-3 px-4 py-3 ${borderClass}`}
    >
      <Text className="text-sm text-text-primary dark:text-text-primary-dark leading-relaxed">
        {highlight.text}
      </Text>

      <View className="flex-row items-center justify-between mt-2">
        {highlight.page != null ? (
          <View className="flex-row items-center gap-x-1">
            <Ionicons name="document-text-outline" size={12} color="#9CA3AF" />
            <Text className="text-xs text-text-muted dark:text-text-muted-dark">p. {highlight.page}</Text>
          </View>
        ) : (
          <View />
        )}
        <Text className="text-xs text-text-muted dark:text-text-muted-dark">Hold to edit</Text>
      </View>
    </Pressable>
  );
}
