import { afterEach, describe, expect, it } from 'vitest';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { verifyHomepageExport } from '../../scripts/verify-homepage-export.mjs';

const fixtureDirectories = [];
const approvedGithubUrl = 'https://github.com/yydshly';

async function createExportFixture({
  enHtml = `<a href="${approvedGithubUrl}">GitHub</a>`,
  zhHtml = `<a href="${approvedGithubUrl}">GitHub</a>`,
  sitemap = '<urlset><url><loc>/</loc></url><url><loc>/en</loc></url><url><loc>/zh</loc></url></urlset>',
  visualLabHtml = '<meta name="robots" content="noindex,nofollow">',
} = {}) {
  const outputDirectory = await mkdtemp(join(tmpdir(), 'homepage-export-'));
  fixtureDirectories.push(outputDirectory);

  await Promise.all([
    writeFile(join(outputDirectory, 'en.html'), enHtml),
    writeFile(join(outputDirectory, 'zh.html'), zhHtml),
    writeFile(join(outputDirectory, 'sitemap.xml'), sitemap),
    writeFile(join(outputDirectory, 'visual-lab-signal-lens.html'), visualLabHtml),
  ]);

  return outputDirectory;
}

afterEach(async () => {
  await Promise.all(
    fixtureDirectories
      .splice(0)
      .map((directory) => rm(directory, { force: true, recursive: true })),
  );
});

describe('verifyHomepageExport', () => {
  it('reports each missing localized public export', async () => {
    const outputDirectory = await createExportFixture();
    await rm(join(outputDirectory, 'en.html'));
    await rm(join(outputDirectory, 'zh.html'));

    expect(verifyHomepageExport({ outputDirectory }).errors).toEqual([
      'Missing /en export output.',
      'Missing /zh export output.',
    ]);
  });

  it('rejects a localized export without the approved GitHub contact URL', async () => {
    const outputDirectory = await createExportFixture({
      enHtml: '<a href="https://github.com">GitHub</a>',
    });

    expect(verifyHomepageExport({ outputDirectory }).errors).toContain(
      `Missing approved GitHub URL in /en export: ${approvedGithubUrl}.`,
    );
  });

  it('rejects mailto links and HTML forms in public exports', async () => {
    const outputDirectory = await createExportFixture({
      enHtml: `<a href="${approvedGithubUrl}">GitHub</a><a href="mailto:hello@example.com">Email</a><form></form>`,
    });

    expect(verifyHomepageExport({ outputDirectory }).errors).toEqual(
      expect.arrayContaining([
        'Public export /en contains a mailto link.',
        'Public export /en contains an HTML form.',
      ]),
    );
  });

  it('rejects a pending-content sentinel in public HTML', async () => {
    const outputDirectory = await createExportFixture({
      zhHtml: `<a href="${approvedGithubUrl}">GitHub</a>INTERNAL_PENDING_CONTENT_SENTINEL`,
    });

    expect(verifyHomepageExport({ outputDirectory }).errors).toContain(
      'Public export /zh contains INTERNAL_PENDING_CONTENT_SENTINEL.',
    );
  });

  it.each(['ENTRY SIGNAL', 'Enter the Observatory'])(
    'rejects internal entry wording in public HTML: %s',
    async (internalWording) => {
      const outputDirectory = await createExportFixture({
        enHtml: `<a href="${approvedGithubUrl}">GitHub</a>${internalWording}`,
      });

      expect(verifyHomepageExport({ outputDirectory }).errors).toContain(
        `Public export /en contains internal wording: ${internalWording}.`,
      );
    },
  );

  it('rejects Visual Lab and locale-index URLs in the sitemap', async () => {
    const outputDirectory = await createExportFixture({
      sitemap:
        '<urlset><url><loc>/visual-lab/signal-lens</loc></url><url><loc>/en/index</loc></url><url><loc>/zh/index.html</loc></url></urlset>',
    });

    expect(verifyHomepageExport({ outputDirectory }).errors).toEqual(
      expect.arrayContaining([
        'Sitemap contains a forbidden Visual Lab URL.',
        'Sitemap contains a forbidden locale-index URL: /en/index.',
        'Sitemap contains a forbidden locale-index URL: /zh/index.html.',
      ]),
    );
  });

  it.each(['/visual-lab?source=internal', '/visual-lab#internal'])(
    'rejects a Visual Lab sitemap URL with a query or hash boundary: %s',
    async (visualLabUrl) => {
      const outputDirectory = await createExportFixture({
        sitemap: `<urlset><url><loc>${visualLabUrl}</loc></url></urlset>`,
      });

      expect(verifyHomepageExport({ outputDirectory }).errors).toContain(
        'Sitemap contains a forbidden Visual Lab URL.',
      );
    },
  );

  it.each(['noindex', 'nofollow'])('rejects Visual Lab HTML without %s', async (directive) => {
    const outputDirectory = await createExportFixture({
      visualLabHtml: `<meta name="robots" content="${directive === 'noindex' ? 'nofollow' : 'noindex'}">`,
    });

    expect(verifyHomepageExport({ outputDirectory }).errors).toContain(
      `Visual Lab export is missing ${directive}.`,
    );
  });

  it('accepts a minimal complete bilingual static export', async () => {
    const outputDirectory = await createExportFixture();

    expect(verifyHomepageExport({ outputDirectory })).toEqual({ errors: [] });
  });
});
