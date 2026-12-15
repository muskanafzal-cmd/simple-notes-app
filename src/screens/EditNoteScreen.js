import React, { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../components/Header';
import { NoteInput } from '../components/NoteInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/spacing';
import { useNotes } from '../context/NotesContext';
import { globalStyles } from '../styles/globalStyles';

export function EditNoteScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { notes, loading, updateNote, deleteNote } = useNotes();
  const note = notes.find((item) => item.id === String(id));

  if (loading || !note) {
    return (
      <SafeAreaView style={globalStyles.screen}>
        <Header onBack={() => router.back()} title="Edit Note" />
        <View style={styles.loadingContainer}>
          {loading ? (
            <ActivityIndicator color={COLORS.primaryText} size="large" />
          ) : (
            <Text style={styles.notFound}>Note not found</Text>
          )}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <EditNoteForm
      deleteNote={deleteNote}
      note={note}
      router={router}
      updateNote={updateNote}
    />
  );
}

function EditNoteForm({ note, router, updateNote, deleteNote }) {
  const [title, setTitle] = useState(note.title || '');
  const [content, setContent] = useState(note.content || '');
  const [isFavorite, setIsFavorite] = useState(Boolean(note.isFavorite));
  const [saving, setSaving] = useState(false);

  async function handleUpdate() {
    if (!title.trim() && !content.trim()) {
      Alert.alert('Note is empty', 'Enter a title or note content before updating.');
      return;
    }

    Keyboard.dismiss();
    setSaving(true);

    try {
      await updateNote(note.id, { title, content, isFavorite });
      Alert.alert('Note updated', 'Your changes were saved.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert('Could not update', error.message || 'Please try again.');
    } finally {
      setSaving(false);
    }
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

  return (
    <SafeAreaView edges={['top']} style={globalStyles.screen}>
      <Header onBack={() => router.back()} title="Edit Note" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <NoteInput
            contentValue={content}
            onContentChange={setContent}
            onTitleChange={setTitle}
            titleValue={title}
          />
          <View style={styles.favoriteRow}>
            <Text style={styles.favoriteLabel}>Mark as Favorite</Text>
            <Switch
              accessibilityLabel="Mark as favorite"
              onValueChange={setIsFavorite}
              thumbColor={COLORS.background}
              trackColor={{ false: COLORS.disabled, true: COLORS.primaryText }}
              value={isFavorite}
            />
          </View>
          <View style={styles.buttonContainer}>
            <PrimaryButton disabled={saving} onPress={handleUpdate} title={saving ? 'Updating...' : 'Update Note'} />
            <PrimaryButton
              onPress={confirmDelete}
              style={styles.deleteButton}
              title="Delete Note"
              variant="destructive"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  notFound: {
    color: COLORS.secondaryText,
    fontSize: 14,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },
  favoriteRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.xl,
  },
  favoriteLabel: {
    color: COLORS.primaryText,
    fontSize: 16,
    fontWeight: '600',
  },
  buttonContainer: {
    marginTop: SPACING.xxl,
  },
  deleteButton: {
    marginTop: SPACING.md,
  },
});
