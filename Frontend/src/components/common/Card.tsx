import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { colors, radius, shadow, space } from '@/theme';

interface CardProps extends ViewProps {
  elevated?: boolean;
  padded?: boolean;
}

export default function Card({ style, elevated, padded = true, children, ...rest }: CardProps) {
  return (
    <View
      style={[styles.base, elevated && shadow.card, padded && { padding: space.lg }, style]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSoft,
  },
});
