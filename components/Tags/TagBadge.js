import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TagBadge({ tag, onRemove }) {
  return (
    <View className="flex-row items-center bg-primary-100 rounded-full px-3 py-1 mr-2 mb-2">
      <Text className="text-xs font-medium text-primary-700">{tag.name}</Text>

      {onRemove && (
        <Pressable
          onPress={() => onRemove(tag.id)}
          hitSlop={6}
          className="ml-1 active:opacity-60"
        >
          <Ionicons name="close-circle" size={14} color="#3730A3" />
        </Pressable>
      )}
    </View>
  );
}
