import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/spacing';

const TAB_DETAILS = {
  index: { label: 'Home', icon: '⌂' },
  search: { label: 'Search', icon: '⌕' },
  favorites: { label: 'Favorites', icon: '★' },
};

export function BottomNavigation({ state, emitter, navigateToTab }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, SPACING.sm) }]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const details = TAB_DETAILS[route.name];
        const onPress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };

        return (
          <TouchableOpacity
            accessibilityRole="tab"
            accessibilityState={{ selected: isFocused }}
            key={route.key}
            onPress={onPress}
            style={styles.tab}
          >
            <Text style={[styles.icon, isFocused && styles.activeText]}>{details.icon}</Text>
            <Text style={[styles.label, isFocused && styles.activeText]}>{details.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    borderTopColor: COLORS.divider,
    borderTopWidth: 1,
    flexDirection: 'row',
    paddingTop: SPACING.sm,
  },
  tab: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    minHeight: 56,
  },
  icon: {
    color: COLORS.secondaryText,
    fontSize: 22,
  },
  label: {
    color: COLORS.secondaryText,
    fontSize: 11,
    marginTop: 2,
  },
  activeText: {
    color: COLORS.primaryText,
    fontWeight: '600',
  },
});
