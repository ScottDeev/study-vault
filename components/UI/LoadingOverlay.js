import { View, ActivityIndicator, Text } from 'react-native';

export default function LoadingOverlay({ message }) {
  return (
    <View className="flex-1 items-center justify-center bg-background dark:bg-background-dark">
      <ActivityIndicator size="large" color="#4F46E5" />
      {message && (
        <Text className="mt-3 text-sm text-text-secondary dark:text-text-secondary-dark">{message}</Text>
      )}
    </View>
  );
}
