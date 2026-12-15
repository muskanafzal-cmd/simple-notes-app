import React, { useRef } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/spacing';

export function NoteInput({ titleValue, contentValue, onTitleChange, onContentChange }) {
  const contentInputRef = useRef(null);

  return (
    <View>
      <Text style={styles.label}>Note Title</Text>
      <TextInput
        accessibilityLabel="Note title"
        onChangeText={onTitleChange}
        onSubmitEditing={() => contentInputRef.current?.focus()}
        placeholder="Note title"
        placeholderTextColor={COLORS.placeholder}
        returnKeyType="next"
        style={styles.titleInput}
        value={titleValue}
      />
      <Text style={styles.label}>Note Content</Text>
      <TextInput
        accessibilityLabel="Note content"
        multiline
        onChangeText={onContentChange}
        placeholder="Write your thoughts here..."
        placeholderTextColor={COLORS.placeholder}
        ref={contentInputRef}
        style={styles.contentInput}
        textAlignVertical="top"
        value={contentValue}
      />
      <Text style={styles.characterCount}>{contentValue.length} characters</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: COLORS.primaryText,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  titleInput: {
    backgroundColor: COLORS.secondaryBackground,
    borderColor: COLORS.cardBorder,
    borderRadius: 12,
    borderWidth: 1,
    color: COLORS.primaryText,
    fontSize: 16,
    height: 52,
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  contentInput: {
    backgroundColor: COLORS.secondaryBackground,
    borderColor: COLORS.cardBorder,
    borderRadius: 12,
    borderWidth: 1,
    color: COLORS.primaryText,
    fontSize: 16,
    lineHeight: 24,
    minHeight: 300,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  characterCount: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: SPACING.sm,
    textAlign: 'right',
  },
});
