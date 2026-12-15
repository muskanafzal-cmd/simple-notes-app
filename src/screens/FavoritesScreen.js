import React from 'react';
import { useRouter } from 'expo-router';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState } from '../components/EmptyState';
import { Header } from '../components/Header';
import { NoteCard } from '../components/NoteCard';
import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/spacing';
import { useNotes } from '../context/NotesContext';
import { globalStyles } from '../styles/globalStyles';
import { sortNotesByRecent } from '../utils/dateUtils';

export default function FavoritesScreen() {
  const router = useRouter();
  const { notes, loading, error, refreshNotes, toggleFavorite } = useNotes();
  const favoriteNotes = sortNotesByRecent(notes).filter((note) => note.isFavorite);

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

    return (
      <EmptyState
        message="Mark your important notes as favorites."
        title="No favorites yet."
      />
    );
  }

  return (
    <SafeAreaView edges={['top']} style={globalStyles.screen}>
      <Header
        subtitle="Your important notes in one place."
        title="Favorites"
      />
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={COLORS.primaryText} size="large" />
        </View>
      ) : (
        <FlatList
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={styles.listContent}
          data={favoriteNotes}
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
  listContent: {
    paddingBottom: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },
});
