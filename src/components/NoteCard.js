import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/spacing';
import { formatDate } from '../utils/dateUtils';
import { FavoriteButton } from './FavoriteButton';

function getPreview(content) {
  const normalized = String(content || '').replace(/\s+/g, ' ').trim();
  return normalized.length > 110 ? `${normalized.slice(0, 110)}...` : normalized;
}

export function NoteCard({ note, onPress, onToggleFavorite }) {
  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [styles.content, pressed && styles.pressed]}
      >
        <Text numberOfLines={1} style={styles.title}>{note.title || 'Untitled note'}</Text>
        <Text numberOfLines={2} style={styles.preview}>{getPreview(note.content)}</Text>
        <Text style={styles.date}>{formatDate(note.updatedAt || note.createdAt)}</Text>
      </Pressable>
      <FavoriteButton
        isFavorite={Boolean(note.isFavorite)}
        onPress={() => onToggleFavorite(note.id)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    borderColor: COLORS.cardBorder,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: SPACING.md,
    minHeight: 112,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  content: {
    flex: 1,
    paddingVertical: SPACING.sm,
  },
  pressed: {
    opacity: 0.65,
  },
  title: {
    color: COLORS.primaryText,
    fontSize: 17,
    fontWeight: '600',
  },
  preview: {
    color: COLORS.secondaryText,
    fontSize: 14,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  date: {
    color: COLORS.placeholder,
    fontSize: 12,
    marginTop: SPACING.sm,
  },
});
