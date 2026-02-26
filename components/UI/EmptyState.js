import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function EmptyState({
  icon = 'albums-outline',
  title = 'Nothing here yet',
  message = 'Add something to get started.',
}) {
  return (
    <View className="flex-1 items-center justify-center px-8">
      <Ionicons name={icon} size={64} color="#C7D2FE" />
      <Text className="mt-4 text-xl font-semibold text-text-primary dark:text-text-primary-dark text-center">
        {title}
      </Text>
      <Text className="mt-2 text-sm text-text-secondary dark:text-text-secondary-dark text-center leading-5">
        {message}
      </Text>
    </View>
  );
}
