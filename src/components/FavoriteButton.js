import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/colors';

export function FavoriteButton({ isFavorite, onPress, size = 24 }) {
  return (
    <TouchableOpacity
      accessibilityLabel={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      accessibilityRole="button"
      accessibilityState={{ selected: isFavorite }}
      hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
      onPress={onPress}
      style={styles.button}
    >
      <Text style={[styles.star, { fontSize: size }]}>{isFavorite ? '★' : '☆'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  star: {
    color: COLORS.primaryText,
  },
});
