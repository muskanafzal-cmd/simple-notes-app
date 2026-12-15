import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/spacing';

export function PrimaryButton({ title, onPress, disabled = false, variant = 'primary', style }) {
  const isDestructive = variant === 'destructive';
  const isSecondary = variant === 'secondary';

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      activeOpacity={0.75}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        isSecondary && styles.secondaryButton,
        isDestructive && styles.destructiveButton,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          isSecondary && styles.secondaryText,
          isDestructive && styles.destructiveText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: COLORS.primaryButton,
    borderRadius: 14,
    height: 52,
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  secondaryButton: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
  },
  destructiveButton: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.destructive,
    borderWidth: 1,
  },
  disabled: {
    backgroundColor: COLORS.disabled,
  },
  text: {
    color: COLORS.buttonText,
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryText: {
    color: COLORS.primaryText,
  },
  destructiveText: {
    color: COLORS.destructive,
  },
});
