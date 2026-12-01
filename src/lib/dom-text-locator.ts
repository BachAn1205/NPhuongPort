import { normalizeComparableText } from "@/lib/review-prompt";

export interface LocatedDomRange {
  range: Range;
  rects: DOMRect[];
  isFixed: boolean;
  anchorElement: HTMLElement | null;
}

const BLOCK_TAGS = new Set([
  "ADDRESS",
  "ARTICLE",
  "ASIDE",
  "BLOCKQUOTE",
  "DD",
  "DIV",
  "DL",
  "DT",
  "FIELDSET",
  "FIGCAPTION",
  "FIGURE",
  "FOOTER",
  "FORM",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "HEADER",
  "HR",
  "LI",
  "MAIN",
  "NAV",
  "OL",
  "P",
  "PRE",
  "SECTION",
  "TABLE",
  "TD",
  "TH",
  "TR",
  "UL",
]);

function getClosestBlockElement(node: Node): Element | null {
  let current: Element | null = node.parentElement;
  while (current) {
    if (BLOCK_TAGS.has(current.tagName)) return current;
    current = current.parentElement;
  }
  return null;
}

function isFixedContainer(el: HTMLElement | null): boolean {
  let cur: HTMLElement | null = el;
  while (cur && cur !== document.body) {
    const pos = window.getComputedStyle(cur).position;
    if (pos === "fixed") return true;
    cur = cur.parentElement;
  }
  return false;
}

interface CharMapEntry {
  node: Text | null;
  offset: number;
  endOffset: number;
}

function buildContainerTextIndex(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (parent.closest(".review-ignore")) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (
        tag === "SCRIPT" ||
        tag === "STYLE" ||
        tag === "NOSCRIPT" ||
        tag === "TEXTAREA" ||
        tag === "INPUT" ||
        tag === "SELECT"
      ) {
        return NodeFilter.FILTER_REJECT;
      }
      if (!node.nodeValue || !node.nodeValue.trim()) {
        // Keep whitespace-only nodes only if they separate inline text
        if (!node.nodeValue) return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const chars: string[] = [];
  const charMap: CharMapEntry[] = [];
  let lastBlock: Element | null = null;

  let currentNode = walker.nextNode() as Text | null;
  while (currentNode) {
    const block = getClosestBlockElement(currentNode);
    if (
      lastBlock &&
      block !== lastBlock &&
      chars.length > 0 &&
      chars[chars.length - 1] !== " "
    ) {
      chars.push(" ");
      charMap.push({ node: null, offset: 0, endOffset: 0 });
    }
    lastBlock = block;

    const text = currentNode.nodeValue || "";
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (/\s/.test(ch)) {
        if (chars.length > 0 && chars[chars.length - 1] !== " ") {
          chars.push(" ");
          charMap.push({ node: currentNode, offset: i, endOffset: i + 1 });
        }
      } else {
        // Normalize curly quotes to straight quotes for consistent comparison
        const normalizedCh =
          ch === "\u201C" || ch === "\u201D" || ch === "\u2018" || ch === "\u2019"
            ? '"'
            : ch;
        chars.push(normalizedCh);
        charMap.push({ node: currentNode, offset: i, endOffset: i + 1 });
      }
    }

    currentNode = walker.nextNode() as Text | null;
  }

  return {
    fullText: chars.join(""),
    charMap,
  };
}

function tryCreateVisibleRange(
  charMap: CharMapEntry[],
  matchStart: number,
  matchEnd: number
): LocatedDomRange | null {
  let startIdx = matchStart;
  while (startIdx < matchEnd && !charMap[startIdx]?.node) {
    startIdx++;
  }

  let endIdx = matchEnd - 1;
  while (endIdx >= startIdx && !charMap[endIdx]?.node) {
    endIdx--;
  }

  const startEntry = charMap[startIdx];
  const endEntry = charMap[endIdx];
  if (!startEntry?.node || !endEntry?.node) return null;

  try {
    const range = document.createRange();
    range.setStart(startEntry.node, startEntry.offset);
    range.setEnd(endEntry.node, endEntry.endOffset);

    const rects = Array.from(range.getClientRects()).filter(
      (r) => r.width > 0.5 && r.height > 0.5
    );
    if (rects.length === 0) return null;

    const anchorElement =
      startEntry.node.parentElement ||
      (range.commonAncestorContainer.nodeType === Node.ELEMENT_NODE
        ? (range.commonAncestorContainer as HTMLElement)
        : range.commonAncestorContainer.parentElement);

    return {
      range,
      rects,
      isFixed: isFixedContainer(anchorElement),
      anchorElement,
    };
  } catch {
    return null;
  }
}

function findVisibleRangeInRoot(
  root: HTMLElement,
  candidates: string[]
): LocatedDomRange | null {
  const { fullText, charMap } = buildContainerTextIndex(root);
  if (!fullText) return null;

  const fullLower = fullText.toLowerCase();

  // Pass 1: exact normalized candidates
  for (const query of candidates) {
    if (!query || query.length < 2) continue;
    let searchFrom = 0;
    while (searchFrom < fullText.length) {
      const idx = fullText.indexOf(query, searchFrom);
      if (idx === -1) break;
      const located = tryCreateVisibleRange(charMap, idx, idx + query.length);
      if (located) return located;
      searchFrom = idx + 1;
    }
  }

  // Pass 2: case-insensitive candidates
  for (const query of candidates) {
    if (!query || query.length < 2) continue;
    const qLower = query.toLowerCase();
    let searchFrom = 0;
    while (searchFrom < fullLower.length) {
      const idx = fullLower.indexOf(qLower, searchFrom);
      if (idx === -1) break;
      const located = tryCreateVisibleRange(charMap, idx, idx + qLower.length);
      if (located) return located;
      searchFrom = idx + 1;
    }
  }

  return null;
}

function buildSearchCandidates(selectedText: string): string[] {
  const cleaned = normalizeComparableText(selectedText);
  if (!cleaned) return [];

  const candidates = new Set<string>([cleaned]);

  // Without surrounding quotes
  const unquoted = cleaned.replace(/^["'`]+|["'`]+$/g, "").trim();
  if (unquoted.length >= 2) candidates.add(unquoted);

  // If multi-line or long selection, also allow matching longest line or prefix
  const lines = selectedText
    .split(/\n+/)
    .map((l) => normalizeComparableText(l))
    .filter((l) => l.length >= 4);
  for (const line of lines) {
    candidates.add(line);
  }

  if (unquoted.length > 48) {
    candidates.add(unquoted.slice(0, 48).trim());
    candidates.add(unquoted.slice(0, 28).trim());
  }

  return Array.from(candidates);
}

/**
 * Finds the exact visible DOM Range matching `selectedText`.
 * Prioritizes `preferredSectionId`, then `<main>`, then `document.body`.
 */
export function findDomRangeForText(
  selectedText: string,
  preferredSectionId?: string | null
): LocatedDomRange | null {
  if (typeof document === "undefined") return null;

  const candidates = buildSearchCandidates(selectedText);
  if (candidates.length === 0) return null;

  const roots: HTMLElement[] = [];
  if (preferredSectionId) {
    const sec = document.getElementById(preferredSectionId);
    if (sec) roots.push(sec);
  }

  const mainEl = document.querySelector("main");
  if (mainEl instanceof HTMLElement && !roots.includes(mainEl)) {
    roots.push(mainEl);
  }

  if (document.body && !roots.includes(document.body)) {
    roots.push(document.body);
  }

  for (const root of roots) {
    const match = findVisibleRangeInRoot(root, candidates);
    if (match) return match;
  }

  return null;
}
