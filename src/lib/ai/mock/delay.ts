export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function jitter(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/** Yields 1–3 words at a time with small random pauses. */
export async function* streamWords(text: string): AsyncGenerator<string> {
  const words = text.split(" ");
  let i = 0;
  while (i < words.length) {
    const chunk = 1 + Math.floor(Math.random() * 3);
    const slice = words.slice(i, i + chunk);
    i += chunk;
    yield slice.join(" ") + (i < words.length ? " " : "");
    await sleep(jitter(20, 45));
  }
}
