import { Pressable, Text } from 'react-native';

export default function Button({ title, onPress, variant = 'primary', disabled = false }) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={[
        'rounded-lg px-5 py-3 items-center justify-center',
        isPrimary
          ? 'bg-primary-500 active:bg-primary-700'
          : 'bg-surface dark:bg-surface-dark border border-primary-500 active:bg-primary-50 dark:active:bg-primary-900',
        disabled && 'opacity-40',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Text
        className={[
          'text-base font-semibold',
          isPrimary ? 'text-white' : 'text-primary-500',
        ].join(' ')}
      >
        {title}
      </Text>
    </Pressable>
  );
}
