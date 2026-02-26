import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function IconButton({ icon, onPress, size = 24, color = '#FFFFFF' }) {
  return (
    <Pressable
      onPress={onPress}
      className="p-2 rounded-full active:opacity-60"
      hitSlop={8}
    >
      <Ionicons name={icon} size={size} color={color} />
    </Pressable>
  );
}
