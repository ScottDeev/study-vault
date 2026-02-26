import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { highlightBgClass } from '../../constants/styles';

const COLORS = ['yellow', 'blue', 'green'];

export default function ColorPicker({ value, onChange }) {
  return (
    <View className="flex-row gap-x-3">
      {COLORS.map((color) => {
        const isSelected = value === color;
        const bgClass = highlightBgClass[color];

        return (
          <Pressable
            key={color}
            onPress={() => onChange?.(color)}
            className={[
              'w-9 h-9 rounded-full items-center justify-center',
              bgClass,
              isSelected ? 'border-2 border-text-primary' : 'border-2 border-transparent',
            ].join(' ')}
            style={isSelected ? { transform: [{ scale: 1.15 }] } : undefined}
          >
            {isSelected && (
              <Ionicons name="checkmark" size={18} color="#1E1B4B" />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}
