import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState } from '../components/EmptyState';
import { Header } from '../components/Header';
import { NoteCard } from '../components/NoteCard';
import { SearchBar } from '../components/SearchBar';
import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/spacing';
import { useNotes } from '../context/NotesContext';
import { globalStyles } from '../styles/globalStyles';
import { sortNotesByRecent } from '../utils/dateUtils';

export default function SearchScreen() {
  const router = useRouter();
  const { notes, loading, error, refreshNotes, toggleFavorite } = useNotes();
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLowerCase();
  const results = normalizedQuery
    ? sortNotesByRecent(notes).filter((note) => {
        const title = String(note.title || '').toLowerCase();
        const content = String(note.content || '').toLowerCase();
        return title.includes(normalizedQuery) || content.includes(normalizedQuery);
      })
    : [];

  async function handleToggleFavorite(id) {
    try {
      await toggleFavorite(id);
    } catch (_error) {
      // The context exposes the storage error to the screen.
    }
  }

  function renderEmpty() {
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

    if (!normalizedQuery) {
      return (
        <EmptyState
          message="Enter a keyword to search your notes."
          title="Search your notes"
        />
      );
    }

    return (
      <EmptyState
        message="Try searching with a different keyword."
        title="No notes found."
      />
    );
  }

  return (
    <SafeAreaView edges={['top']} style={globalStyles.screen}>
      <Header title="Search" />
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={COLORS.primaryText} size="large" />
        </View>
      ) : (
        <FlatList
          ListEmptyComponent={renderEmpty}
          ListHeaderComponent={
            <View style={styles.searchContainer}>
              <SearchBar
                autoFocus
                onChangeText={setQuery}
                onClear={() => setQuery('')}
                value={query}
              />
            </View>
          }
          contentContainerStyle={styles.listContent}
          data={results}
          keyboardShouldPersistTaps="handled"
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  searchContainer: {
    marginBottom: SPACING.xl,
  },
  listContent: {
    paddingBottom: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },
});
