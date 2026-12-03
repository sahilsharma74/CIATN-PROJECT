/**
 * CIATN Institute - Contextual Internal & External Linking Map
 * Maps exact course, masterclass, educational topic, and Skintillatingg keywords
 * to their verified existing routes or external URLs.
 */

export const SKINTILLATINGG_URL = 'https://www.skintillatingg.co.in/';

export const KEYWORD_LINKS = [
  // Skintillatingg brand mentions (longest first)
  { keyword: 'Skintillatingg by Dr. Akshaya Jain', href: SKINTILLATINGG_URL, type: 'skintillatingg' },
  { keyword: 'Skintillating Skin & Aesthetic Clinic', href: SKINTILLATINGG_URL, type: 'skintillatingg' },
  { keyword: 'Skintillatingg Clinic', href: SKINTILLATINGG_URL, type: 'skintillatingg' },
  { keyword: 'Skintillatingg', href: SKINTILLATINGG_URL, type: 'skintillatingg' },

  // PG Diplomas
  { keyword: 'PG Diploma in Clinical Cosmetology (PGDCC)', href: '/courses/pg-diploma-in-clinical-cosmetology', type: 'course' },
  { keyword: 'PG Diploma in Clinical Cosmetology', href: '/courses/pg-diploma-in-clinical-cosmetology', type: 'course' },
  { keyword: 'PG Diploma in Medical Cosmetology', href: '/courses/pg-diploma-in-clinical-cosmetology', type: 'course' },
  { keyword: 'PGDCC', href: '/courses/pg-diploma-in-clinical-cosmetology', type: 'course' },
  { keyword: 'PG Diploma in Trichology (PGDT)', href: '/courses/pg-diploma-in-trichology', type: 'course' },
  { keyword: 'PG Diploma in Trichology', href: '/courses/pg-diploma-in-trichology', type: 'course' },
  { keyword: 'PGDT', href: '/courses/pg-diploma-in-trichology', type: 'course' },

  // Fellowships
  { keyword: 'Fellowship in Facial Aesthetics & Clinical Cosmetology', href: '/courses/fellowship-in-facial-aesthetics-clinical-cosmetology', type: 'course' },
  { keyword: 'Fellowship in Facial Aesthetics', href: '/courses/fellowship-in-facial-aesthetics-clinical-cosmetology', type: 'course' },
  { keyword: 'Fellowship in Medical Cosmetology', href: '/courses/fellowship-in-medical-cosmetology', type: 'course' },
  { keyword: 'Fellowship in Cosmetology', href: '/courses/fellowship-in-medical-cosmetology', type: 'course' },

  // Diplomas
  { keyword: 'Advanced Diploma in Cosmetology', href: '/courses/advanced-diploma-in-cosmetology', type: 'course' },
  { keyword: 'Advanced Diploma in Trichology', href: '/courses/advanced-diploma-in-trichology', type: 'course' },
  { keyword: 'Diploma in Clinical Cosmetology', href: '/courses/diploma-in-clinical-cosmetology', type: 'course' },
  { keyword: 'Diploma in Clinical Trichology', href: '/courses/diploma-in-clinical-trichology', type: 'course' },
  { keyword: 'Diploma in Laser Technicians', href: '/courses/diploma-in-laser-technicians', type: 'course' },

  // Masterclasses
  { keyword: 'Masterclass in Botox and Fillers', href: '/courses/masterclass-in-botox-and-fillers', type: 'masterclass' },
  { keyword: 'Masterclass in Chemical Peels', href: '/courses/masterclass-in-chemical-peels', type: 'masterclass' },
  { keyword: 'Masterclass in Thread Lift', href: '/courses/masterclass-in-thread-lift', type: 'masterclass' },
  { keyword: 'Masterclass in Mesotherapy & PRP', href: '/courses/masterclass-in-mesotherapy-prp', type: 'masterclass' },
  { keyword: 'Masterclass in Laser Hair Reduction', href: '/courses/masterclass-in-laser-hair-reduction', type: 'masterclass' },

  // Course & Masterclass Short Keywords
  { keyword: 'Botox and Fillers', href: '/courses/masterclass-in-botox-and-fillers', type: 'masterclass' },
  { keyword: 'Botox & Fillers', href: '/courses/masterclass-in-botox-and-fillers', type: 'masterclass' },
  { keyword: 'Chemical Peels', href: '/courses/masterclass-in-chemical-peels', type: 'masterclass' },
  { keyword: 'Thread Lift', href: '/courses/masterclass-in-thread-lift', type: 'masterclass' },
  { keyword: 'Mesotherapy & PRP', href: '/courses/masterclass-in-mesotherapy-prp', type: 'masterclass' },
  { keyword: 'Mesotherapy', href: '/courses/masterclass-in-mesotherapy-prp', type: 'masterclass' },
  { keyword: 'PRP', href: '/courses/masterclass-in-mesotherapy-prp', type: 'masterclass' },
  { keyword: 'Laser Hair Reduction', href: '/courses/masterclass-in-laser-hair-reduction', type: 'masterclass' },
  { keyword: 'Medical Cosmetology', href: '/courses/fellowship-in-medical-cosmetology', type: 'course' },
  { keyword: 'Clinical Cosmetology', href: '/courses/diploma-in-clinical-cosmetology', type: 'course' },
  { keyword: 'Aesthetic Cosmetology', href: '/courses/advanced-diploma-in-cosmetology', type: 'course' },
  { keyword: 'Facial Aesthetics', href: '/courses/fellowship-in-facial-aesthetics-clinical-cosmetology', type: 'course' },
  { keyword: 'Medical Trichology', href: '/courses/pg-diploma-in-trichology', type: 'course' },
  { keyword: 'Clinical Trichology', href: '/courses/diploma-in-clinical-trichology', type: 'course' },

  // Educational Topics
  { keyword: 'Aesthetic Medicine', href: '/courses/fellowship-in-medical-cosmetology', type: 'topic' },
  { keyword: 'Masterclasses', href: '/courses', type: 'topic' },
  { keyword: 'Clinical Training', href: '/courses', type: 'topic' },
  { keyword: 'Practical Training', href: '/book-a-demo', type: 'topic' },
  { keyword: 'Workshops', href: '/courses', type: 'topic' },
];

// Sort longest keyword first so longer phrases match before shorter substrings
const SORTED_KEYWORDS = [...KEYWORD_LINKS].sort(
  (a, b) => b.keyword.length - a.keyword.length
);

const ESCAPED_PATTERNS = SORTED_KEYWORDS.map((item) =>
  item.keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
);

const KEYWORD_REGEX = new RegExp(`\\b(${ESCAPED_PATTERNS.join('|')})\\b`, 'gi');

const KEYWORD_MAP = new Map(
  SORTED_KEYWORDS.map((item) => [item.keyword.toLowerCase(), item])
);

/**
 * Splits a plain string into an array of strings and link descriptor objects.
 * Avoids linking the same keyword more than once per paragraph to prevent over-linking.
 */
export function parseContextualLinks(text, currentPath = '') {
  if (!text || typeof text !== 'string') return [text];

  const parts = [];
  const seen = new Set();
  let lastIndex = 0;

  KEYWORD_REGEX.lastIndex = 0;
  let match;

  while ((match = KEYWORD_REGEX.exec(text)) !== null) {
    const matchedText = match[0];
    const entry = KEYWORD_MAP.get(matchedText.toLowerCase());

    if (!entry) continue;
    // Skip self-linking to the exact current page or duplicate links in the same block
    if (entry.href === currentPath || seen.has(entry.href)) continue;

    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    seen.add(entry.href);
    parts.push({
      text: matchedText,
      href: entry.href,
      type: entry.type,
    });

    lastIndex = KEYWORD_REGEX.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : [text];
}
