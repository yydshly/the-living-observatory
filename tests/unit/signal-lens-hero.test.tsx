import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { SignalLensHero, SignalLensHeroCopy } from '../../src/features/signal-lens/SignalLensHero';

const approvedCopy = {
  en: {
    eyebrow: 'THE LIVING OBSERVATORY · ENTRY SIGNAL',
    headline: 'Observe where intelligence meets everyday life.',
    subtitle:
      'I build to understand how AI changes presence, perception, expression, and agency. Public observations appear only when their evidence is ready.',
    primaryAction: 'Enter the Observatory',
    secondaryAction: 'Read the Method',
  },
  zh: {
    eyebrow: 'THE LIVING OBSERVATORY · 入口信号',
    headline: '观察智能与日常生活相遇的地方。',
    subtitle: '我通过构建来理解 AI 如何改变在场、感知、表达与行动。只有证据完备的观察才会公开。',
    primaryAction: '进入观测站',
    secondaryAction: '了解观察方法',
  },
} as const;

describe('Signal Lens hero', () => {
  it.each(Object.entries(approvedCopy))(
    'renders only the approved %s hero copy',
    (locale, copy) => {
      const markup = renderToStaticMarkup(
        <SignalLensHeroCopy locale={locale as keyof typeof approvedCopy} />,
      );

      expect(markup).toContain(copy.eyebrow);
      expect(markup).toContain(copy.headline);
      expect(markup).toContain(copy.subtitle);
      expect(markup).toContain(copy.primaryAction);
      expect(markup).toContain(copy.secondaryAction);
      expect(markup).not.toContain(
        locale === 'en' ? approvedCopy.zh.headline : approvedCopy.en.headline,
      );
    },
  );

  it('provides a local EN/中文 preview control alongside the composed instrument', () => {
    const markup = renderToStaticMarkup(<SignalLensHero />);

    expect(markup).toContain('data-signal-lens-language-preview');
    expect(markup).toContain('>EN<');
    expect(markup).toContain('>中文<');
    expect(markup).toContain('data-signal-lens-instrument');
  });

  it('renders a compact optical handoff band instead of leaving a black buffer below the lens', () => {
    const markup = renderToStaticMarkup(<SignalLensHero />);

    expect(markup).toContain('data-signal-lens-optical-handoff');
    expect(markup).toContain('data-signal-lens-transition-slit-edge');
  });
});
