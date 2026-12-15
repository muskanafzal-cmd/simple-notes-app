import React from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/spacing';

export function SearchBar({ value, onChangeText, onClear, autoFocus = false }) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>⌕</Text>
      <TextInput
        accessibilityLabel="Search notes"
        autoCapitalize="none"
        autoCorrect={false}
        autoFocus={autoFocus}
        onChangeText={onChangeText}
        placeholder="Search your notes..."
        placeholderTextColor={COLORS.placeholder}
        returnKeyType="search"
        style={styles.input}
        value={value}
      />
      {value ? (
        <TouchableOpacity
          accessibilityLabel="Clear search"
          accessibilityRole="button"
          onPress={onClear}
          style={styles.clearButton}
        >
          <Text style={styles.clearText}>×</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: COLORS.secondaryBackground,
    borderColor: COLORS.cardBorder,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    height: 52,
    paddingHorizontal: SPACING.lg,
  },
  icon: {
    color: COLORS.primaryText,
    fontSize: 22,
    marginRight: SPACING.sm,
  },
  input: {
    color: COLORS.primaryText,
    flex: 1,
    fontSize: 15,
  },
  clearButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  clearText: {
    color: COLORS.secondaryText,
    fontSize: 26,
  },
});
