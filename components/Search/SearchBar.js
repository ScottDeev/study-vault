import { useEffect, useRef, useState } from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const DEBOUNCE_MS = 150;

export default function SearchBar({ onSearch, placeholder = 'Search articles…', autoFocus = false }) {
  const [query, setQuery] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleChange(text) {
    setQuery(text);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      onSearch?.(text);
    }, DEBOUNCE_MS);
  }

  function handleClear() {
    setQuery('');
    if (timerRef.current) clearTimeout(timerRef.current);
    onSearch?.('');
  }

  return (
    <View className="flex-row items-center bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-xl px-3 py-2 mx-4 my-2">
      <Ionicons name="search-outline" size={16} color="#6B7280" />
      <TextInput
        className="flex-1 ml-2 text-sm text-text-primary dark:text-text-primary-dark"
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={query}
        onChangeText={handleChange}
        autoFocus={autoFocus}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="never"
      />
      {query.length > 0 && (
        <Pressable onPress={handleClear} hitSlop={8}>
          <Ionicons name="close-circle" size={16} color="#9CA3AF" />
        </Pressable>
      )}
    </View>
  );
}
