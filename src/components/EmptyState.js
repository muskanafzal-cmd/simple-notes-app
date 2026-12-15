import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/spacing';
import { PrimaryButton } from './PrimaryButton';

export function EmptyState({ title, message, actionLabel, onAction }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? (
        <PrimaryButton onPress={onAction} style={styles.button} title={actionLabel} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.xxxl,
  },
  title: {
    color: COLORS.primaryText,
    fontSize: 18,
    fontWeight: '600',
  },
  message: {
    color: COLORS.secondaryText,
    fontSize: 14,
    lineHeight: 20,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  button: {
    marginTop: SPACING.xl,
    minWidth: 180,
  },
});
