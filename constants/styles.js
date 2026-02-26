import { StyleSheet } from 'react-native';

export const HighlightColors = {
  yellow: 'yellow',
  blue: 'blue',
  green: 'green',
};

export const highlightBgClass = {
  yellow: 'bg-highlight-yellow',
  blue:   'bg-highlight-blue',
  green:  'bg-highlight-green',
};

export const highlightBorderClass = {
  yellow: 'border-l-4 border-highlight-yellow',
  blue:   'border-l-4 border-highlight-blue',
  green:  'border-l-4 border-highlight-green',
};

export const Shadows = StyleSheet.create({
  sm: {
    shadowColor: '#1E1B4B',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#1E1B4B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    elevation: 4,
  },
});

export const Spacing = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   24,
  xxl:  32,
  xxxl: 48,
};

export const Radius = {
  sm:   6,
  md:   10,
  lg:   16,
  full: 9999,
};
