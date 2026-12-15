import React from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState } from '../components/EmptyState';
import { FavoriteButton } from '../components/FavoriteButton';
import { Header } from '../components/Header';
import { PrimaryButton } from '../components/PrimaryButton';
import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/spacing';
import { useNotes } from '../context/NotesContext';
import { globalStyles } from '../styles/globalStyles';
import { formatDateTime } from '../utils/dateUtils';

export function NoteDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { notes, loading, deleteNote, toggleFavorite } = useNotes();
  const note = notes.find((item) => item.id === String(id));

  function openMenu() {
    Alert.alert('Note actions', undefined, [
      {
        text: 'Edit',
        onPress: () => router.push({ pathname: '/edit/[id]', params: { id: note.id } }),
      },
      { text: 'Delete', style: 'destructive', onPress: confirmDelete },
      { text: 'Cancel', style: 'cancel' },
    ]);
  }

  function confirmDelete() {
    Alert.alert('Delete note?', 'This action cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: handleDelete },
    ]);
  }

  async function handleDelete() {
    try {
      await deleteNote(note.id);
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Could not delete', error.message || 'Please try again.');
    }
  }

  async function handleFavorite() {
    try {
      await toggleFavorite(note.id);
    } catch (error) {
      Alert.alert('Could not update', error.message || 'Please try again.');
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={globalStyles.screen}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={COLORS.primaryText} size="large" />
        </View>
      </SafeAreaView>
    );
  }

  if (!note) {
    return (
      <SafeAreaView style={globalStyles.screen}>
        <Header onBack={() => router.back()} title="Note Details" />
        <EmptyState
          message="This note is no longer available."
          title="Note not found"
        />
      </SafeAreaView>
    );
  }

  const wasUpdated = note.updatedAt && note.updatedAt !== note.createdAt;

  return (
    <SafeAreaView edges={['top']} style={globalStyles.screen}>
      <Header
        onBack={() => router.back()}
        rightAction={
          <TouchableOpacity
            accessibilityLabel="Open note actions"
            accessibilityRole="button"
            onPress={openMenu}
            style={styles.menuButton}
          >
            <Text style={styles.menuIcon}>⋯</Text>
          </TouchableOpacity>
        }
        title="Note Details"
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.noteTitle}>{note.title || 'Untitled note'}</Text>
          <FavoriteButton isFavorite={Boolean(note.isFavorite)} onPress={handleFavorite} />
        </View>
        <Text style={styles.date}>Created {formatDateTime(note.createdAt)}</Text>
        {wasUpdated ? <Text style={styles.date}>Updated {formatDateTime(note.updatedAt)}</Text> : null}
        <View style={styles.divider} />
        <Text style={styles.noteContent}>{note.content}</Text>
        <PrimaryButton
          onPress={() => router.push({ pathname: '/edit/[id]', params: { id: note.id } })}
          style={styles.editButton}
          title="Edit Note"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  menuButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  menuIcon: {
    color: COLORS.primaryText,
    fontSize: 28,
  },
  content: {
    paddingBottom: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  noteTitle: {
    color: COLORS.primaryText,
    flex: 1,
    fontSize: 24,
    fontWeight: '700',
  },
  date: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: SPACING.sm,
  },
  divider: {
    backgroundColor: COLORS.divider,
    height: 1,
    marginVertical: SPACING.xl,
  },
  noteContent: {
    color: COLORS.primaryText,
    fontSize: 16,
    lineHeight: 25,
  },
  editButton: {
    marginTop: SPACING.xxxl,
  },
});
