import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { getHomepageContent } from '../../src/features/homepage/content';
import { HomepageMethod } from '../../src/features/homepage/HomepageMethod';

describe('Homepage method', () => {
  it.each(['en', 'zh'] as const)(
    'renders the approved %s four-step method in serialized order',
    (locale) => {
      const content = getHomepageContent(locale);
      const markup = renderToStaticMarkup(<HomepageMethod content={content.method} />);

      expect(markup).toContain('id="method"');
      expect(markup).toContain('<ol');
      expect(markup.match(/data-homepage-method-step=/g)).toHaveLength(4);
      expect(markup).toContain(content.method.heading);
      expect(markup).not.toMatch(/href="\/observations|progress|completion/i);
      expect(markup.match(/<h2/g)).toHaveLength(1);

      const positions = content.method.steps.map((step) => markup.indexOf(step));
      expect(positions.every((position) => position >= 0)).toBe(true);
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
    },
  );
});
