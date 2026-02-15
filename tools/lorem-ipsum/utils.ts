const SENTENCES = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.",
  "Nulla facilisi morbi tempus iaculis urna id volutpat lacus.",
  "Viverra accumsan in nisl nisi scelerisque eu ultrices vitae.",
  "Amet consectetur adipiscing elit pellentesque habitant morbi tristique senectus.",
  "Turpis egestas integer eget aliquet nibh praesent tristique magna.",
  "Pellentesque habitant morbi tristique senectus et netus et malesuada fames.",
  "Facilisis magna etiam tempor orci eu lobortis elementum nibh.",
  "Eget nulla facilisi etiam dignissim diam quis enim lobortis.",
  "Pretium quam vulputate dignissim suspendisse in est ante in.",
  "Risus viverra adipiscing at in tellus integer feugiat scelerisque.",
  "Feugiat in ante metus dictum at tempor commodo ullamcorper.",
  "Nunc sed blandit libero volutpat sed cras ornare arcu.",
  "Vitae congue mauris rhoncus aenean vel elit scelerisque mauris.",
  "Ultrices sagittis orci a scelerisque purus semper eget duis.",
  "Cursus euismod quis viverra nibh cras pulvinar mattis nunc.",
  "Amet volutpat consequat mauris nunc congue nisi vitae suscipit.",
];

function pickRandom<T>(arr: T[], count: number): T[] {
  const result: T[] = [];
  for (let i = 0; i < count; i++) {
    result.push(arr[Math.floor(Math.random() * arr.length)]);
  }
  return result;
}

export function generate(paragraphs: number): string {
  const count = Math.max(1, Math.min(paragraphs, 50));
  const result: string[] = [];

  for (let i = 0; i < count; i++) {
    const sentenceCount = 4 + Math.floor(Math.random() * 4);
    const sentences = pickRandom(SENTENCES, sentenceCount);
    result.push(sentences.join(" "));
  }

  return result.join("\n\n");
}
