import Link from 'next/link';
import { parseContextualLinks, SKINTILLATINGG_URL } from '@/lib/linking';

const linkClass = 'contextual-link';

export function CourseLink({ href, children, className = '' }) {
  return (
    <Link href={href} className={`${linkClass} ${className}`.trim()}>
      {children}
    </Link>
  );
}

export function MasterclassLink({ href, children, className = '' }) {
  return (
    <Link href={href} className={`${linkClass} ${className}`.trim()}>
      {children}
    </Link>
  );
}

export function TopicLink({ href, children, className = '' }) {
  return (
    <Link href={href} className={`${linkClass} ${className}`.trim()}>
      {children}
    </Link>
  );
}

export function SkintillatinggLink({ children = 'Skintillatingg', className = '' }) {
  return (
    <a
      href={SKINTILLATINGG_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${linkClass} ${className}`.trim()}
    >
      {children}
    </a>
  );
}

/**
 * Renders plain text with contextual internal links and Skintillatingg external links.
 */
export function ContextualText({ text, currentPath = '' }) {
  const parts = parseContextualLinks(text, currentPath);

  return (
    <>
      {parts.map((part, index) => {
        if (typeof part === 'string') return part;

        if (part.type === 'skintillatingg') {
          return (
            <SkintillatinggLink key={`${part.href}-${index}`}>
              {part.text}
            </SkintillatinggLink>
          );
        }

        if (part.type === 'masterclass') {
          return (
            <MasterclassLink key={`${part.href}-${index}`} href={part.href}>
              {part.text}
            </MasterclassLink>
          );
        }

        if (part.type === 'topic') {
          return (
            <TopicLink key={`${part.href}-${index}`} href={part.href}>
              {part.text}
            </TopicLink>
          );
        }

        return (
          <CourseLink key={`${part.href}-${index}`} href={part.href}>
            {part.text}
          </CourseLink>
        );
      })}
    </>
  );
}
