export function analyze(text: string): {
  words: number;
  characters: number;
  sentences: number;
  paragraphs: number;
  readingTime: string;
} {
  if (!text.trim()) {
    return { words: 0, characters: 0, sentences: 0, paragraphs: 0, readingTime: "0 sec" };
  }

  const characters = text.length;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length || 1;

  const minutes = words / 200;
  let readingTime: string;
  if (minutes < 1) {
    readingTime = `${Math.max(1, Math.ceil(minutes * 60))} sec`;
  } else {
    readingTime = `${Math.ceil(minutes)} min`;
  }

  return { words, characters, sentences, paragraphs, readingTime };
}
