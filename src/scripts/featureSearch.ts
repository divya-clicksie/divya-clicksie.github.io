export function searchTerms(text: string): string[] {
  return text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

// Keep names like "Nara Baby" intact when the visitor is searching by name.
export function featureQuery(text: string) {
  const words = searchTerms(text);
  if (!/^(when|what|how|did|has|was)$/.test(words[0])) return words;
  const keywords = words.filter(word =>
    !/^(when|what|how|did|has|was|is|the|my|our|baby|he|she|they|his|her|their|i|a|an)$/.test(word));
  return keywords.length ? keywords : words;
}

// Index each entry once. Different entries can share a capability but need different aliases.
export function featureMatcher(title: string, aliases: string, topic: string, details: string) {
  const names = searchTerms(title);
  const synonyms = searchTerms(aliases);
  const topicWords = new Set(searchTerms(topic));
  const body = new Set(searchTerms(details));
  return (terms: string[]) => {
    let score = 1;
    for (const term of terms) {
      if (names.includes(term) || synonyms.includes(term)) score += 2;
      // Short prefixes in hidden aliases can be misleading, e.g. "nap" in "nappy".
      else if (names.some(name => name.startsWith(term)) ||
        (term.length >= 4 && synonyms.some(word => word.startsWith(term)))) score++;
      else if (!topicWords.has(term) && !body.has(term) && !body.has(term + 's')) return 0;
    }
    return score;
  };
}
