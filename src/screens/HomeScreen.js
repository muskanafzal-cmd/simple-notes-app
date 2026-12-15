import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState } from '../components/EmptyState';
import { Header } from '../components/Header';
import { NoteCard } from '../components/NoteCard';
import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/spacing';
import { useNotes } from '../context/NotesContext';
import { globalStyles } from '../styles/globalStyles';
import { sortNotesByRecent } from '../utils/dateUtils';

const FILTERS = ['All', 'Favorites', 'Recent'];

export function HomeScreen() {
  const router = useRouter();
  const { notes, loading, error, refreshNotes, toggleFavorite } = useNotes();
  const [filter, setFilter] = useState('All');
  const sortedNotes = sortNotesByRecent(notes);
  const visibleNotes =
    filter === 'Favorites'
      ? sortedNotes.filter((note) => note.isFavorite)
      : filter === 'Recent'
        ? sortedNotes.slice(0, 10)
        : sortedNotes;

  async function handleToggleFavorite(id) {
    try {
      await toggleFavorite(id);
    } catch (_error) {
      // The context exposes the storage error to the screen.
    }
  }

  function renderEmptyState() {
    if (error) {
      return (
        <EmptyState
          actionLabel="Try again"
          message={error}
          onAction={refreshNotes}
          title="Unable to load notes"
        />
      );
    }

    if (notes.length === 0) {
      return (
        <EmptyState
          actionLabel="Create Note"
          message="Create your first note to get started."
          onAction={() => router.push('/create')}
          title="No notes yet"
        />
      );
    }

    return (
      <EmptyState
        message={filter === 'Favorites' ? 'Mark important notes as favorites.' : 'No recent notes to show.'}
        title={filter === 'Favorites' ? 'No favorite notes' : 'No recent notes'}
      />
    );
  }

  return (
    <SafeAreaView edges={['top']} style={globalStyles.screen}>
      <Header
        rightAction={
          <TouchableOpacity
            accessibilityLabel="Open search"
            accessibilityRole="button"
            onPress={() => router.push('/(tabs)/search')}
            style={styles.searchButton}
          >
            <Text style={styles.searchIcon}>⌕</Text>
          </TouchableOpacity>
        }
        subtitle="Keep your thoughts organized."
        title="My Notes"
      />
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={COLORS.primaryText} size="large" />
        </View>
      ) : (
        <FlatList
          ListEmptyComponent={renderEmptyState}
          ListHeaderComponent={
            <View style={styles.filterContainer}>
              {FILTERS.map((filterName) => (
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityState={{ selected: filter === filterName }}
                  key={filterName}
                  onPress={() => setFilter(filterName)}
                  style={[styles.filterButton, filter === filterName && styles.filterActive]}
                >
                  <Text style={[styles.filterText, filter === filterName && styles.filterTextActive]}>
                    {filterName}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          }
          contentContainerStyle={styles.listContent}
          data={visibleNotes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NoteCard
              note={item}
              onPress={() => router.push({ pathname: '/note/[id]', params: { id: item.id } })}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        />
      )}
      <TouchableOpacity
        accessibilityLabel="Create a new note"
        accessibilityRole="button"
        onPress={() => router.push('/create')}
        style={styles.fab}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  searchIcon: {
    color: COLORS.primaryText,
    fontSize: 26,
  },
  loadingContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  listContent: {
    paddingBottom: 112,
    paddingHorizontal: SPACING.xl,
  },
  filterContainer: {
    backgroundColor: COLORS.secondaryBackground,
    borderRadius: 14,
    flexDirection: 'row',
    marginBottom: SPACING.xl,
    padding: SPACING.xs,
  },
  filterButton: {
    alignItems: 'center',
    borderRadius: 11,
    flex: 1,
    height: 40,
    justifyContent: 'center',
  },
  filterActive: {
    backgroundColor: COLORS.primaryButton,
  },
  filterText: {
    color: COLORS.secondaryText,
    fontSize: 13,
    fontWeight: '600',
  },
  filterTextActive: {
    color: COLORS.buttonText,
  },
  fab: {
    alignItems: 'center',
    backgroundColor: COLORS.primaryButton,
    borderRadius: 28,
    bottom: 88,
    height: 56,
    justifyContent: 'center',
    position: 'absolute',
    right: SPACING.xl,
    width: 56,
  },
  fabText: {
    color: COLORS.buttonText,
    fontSize: 30,
    lineHeight: 32,
  },
});
