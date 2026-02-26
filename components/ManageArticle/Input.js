import { View, Text, TextInput } from 'react-native';

export default function Input({ label, error, style, ...props }) {
  const invalid = !!error;

  return (
    <View className="mb-4">
      <Text
        className={[
          'mb-1 text-sm font-medium',
          invalid ? 'text-error' : 'text-text-secondary dark:text-text-secondary-dark',
        ].join(' ')}
      >
        {label}
      </Text>

      <TextInput
        className={[
          'bg-surface dark:bg-surface-dark rounded-lg px-4 py-3 text-base text-text-primary dark:text-text-primary-dark border',
          invalid ? 'border-error' : 'border-border dark:border-border-dark',
        ].join(' ')}
        placeholderTextColor="#9CA3AF"
        {...props}
      />

      {invalid && (
        <Text className="mt-1 text-xs text-error">{error}</Text>
      )}
    </View>
  );
}
