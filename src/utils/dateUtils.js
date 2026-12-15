export function formatDate(timestamp) {
  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return 'Unknown date';
  }

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(timestamp) {
  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return 'Unknown date';
  }

  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function sortNotesByRecent(notes) {
  return [...notes].sort((first, second) => {
    const firstTime = new Date(first.updatedAt || first.createdAt).getTime();
    const secondTime = new Date(second.updatedAt || second.createdAt).getTime();
    return secondTime - firstTime;
  });
}
