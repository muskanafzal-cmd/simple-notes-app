import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../components/Header';
import { NoteInput } from '../components/NoteInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { SPACING } from '../constants/spacing';
import { useNotes } from '../context/NotesContext';
import { globalStyles } from '../styles/globalStyles';

export function CreateNoteScreen() {
  const router = useRouter();
  const { createNote } = useNotes();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!title.trim() && !content.trim()) {
      Alert.alert('Note is empty', 'Enter a title or note content before saving.');
      return;
    }

    Keyboard.dismiss();
    setSaving(true);

    try {
      await createNote({ title, content });
      Alert.alert('Note saved', 'Your note was saved on this device.', [
        {
          text: 'OK',
          onPress: () => router.replace('/(tabs)'),
        },
      ]);
    } catch (error) {
      Alert.alert('Could not save', error.message || 'Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView edges={['top']} style={globalStyles.screen}>
      <Header onBack={() => router.back()} title="Create Note" />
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
          <View style={styles.buttonContainer}>
            <PrimaryButton disabled={saving} onPress={handleSave} title={saving ? 'Saving...' : 'Save Note'} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },
  buttonContainer: {
    marginTop: SPACING.xxl,
  },
});
