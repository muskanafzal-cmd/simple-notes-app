import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@simple_notes:notes';

function parseNotes(rawNotes) {
  if (!rawNotes) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawNotes);
    return Array.isArray(parsed) ? parsed : [];
  } catch (_error) {
    throw new Error('Saved notes could not be read.');
  }
}

async function readNotes() {
  const rawNotes = await AsyncStorage.getItem(STORAGE_KEY);
  return parseNotes(rawNotes);
}

async function writeNotes(notes) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function validateNoteText(title, content) {
  const normalizedTitle = String(title || '').trim();
  const normalizedContent = String(content || '').trim();

  if (!normalizedTitle && !normalizedContent) {
    throw new Error('Enter a title or note content.');
  }

  return { normalizedTitle, normalizedContent };
}

function createUniqueId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export async function getNotes() {
  return readNotes();
}

export async function createNote({ title, content }) {
  const { normalizedTitle, normalizedContent } = validateNoteText(title, content);
  const notes = await readNotes();
  const timestamp = Date.now();
  const note = {
    id: createUniqueId(),
    title: normalizedTitle,
    content: normalizedContent,
    createdAt: timestamp,
    updatedAt: timestamp,
    isFavorite: false,
  };

  await writeNotes([note, ...notes]);
  return note;
}

export async function updateNote(id, changes) {
  const notes = await readNotes();
  const noteIndex = notes.findIndex((note) => note.id === id);

  if (noteIndex === -1) {
    throw new Error('The note could not be found.');
  }

  const currentNote = notes[noteIndex];
  const nextTitle = changes.title === undefined ? currentNote.title : changes.title;
  const nextContent = changes.content === undefined ? currentNote.content : changes.content;
  const { normalizedTitle, normalizedContent } = validateNoteText(nextTitle, nextContent);
  const updatedNote = {
    ...currentNote,
    title: normalizedTitle,
    content: normalizedContent,
    isFavorite:
      changes.isFavorite === undefined ? currentNote.isFavorite : Boolean(changes.isFavorite),
    updatedAt: Date.now(),
  };
  const updatedNotes = [...notes];
  updatedNotes[noteIndex] = updatedNote;

  await writeNotes(updatedNotes);
  return updatedNote;
}

export async function deleteNote(id) {
  const notes = await readNotes();
  const updatedNotes = notes.filter((note) => note.id !== id);

  if (updatedNotes.length === notes.length) {
    throw new Error('The note could not be found.');
  }

  await writeNotes(updatedNotes);
  return id;
}

export async function toggleFavorite(id) {
  const notes = await readNotes();
  const noteIndex = notes.findIndex((note) => note.id === id);

  if (noteIndex === -1) {
    throw new Error('The note could not be found.');
  }

  const updatedNote = {
    ...notes[noteIndex],
    isFavorite: !notes[noteIndex].isFavorite,
    updatedAt: Date.now(),
  };
  const updatedNotes = [...notes];
  updatedNotes[noteIndex] = updatedNote;

  await writeNotes(updatedNotes);
  return updatedNote;
}
