import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const approvedGithubUrl = 'https://github.com/yydshly';
const localeExports = [
  { locale: 'en', candidates: ['en.html', 'en/index.html'] },
  { locale: 'zh', candidates: ['zh.html', 'zh/index.html'] },
];
const visualLabCandidates = [
  'visual-lab/signal-lens.html',
  'visual-lab/signal-lens/index.html',
  'visual-lab-signal-lens.html',
];

function readFirstExportFile(outputDirectory, candidates) {
  const filePath = candidates
    .map((candidate) => resolve(outputDirectory, candidate))
    .find(existsSync);

  return filePath ? readFileSync(filePath, 'utf8') : null;
}

function hasApprovedGithubLink(html) {
  const escapedUrl = approvedGithubUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`<a\\b[^>]*\\bhref=(["'])${escapedUrl}\\1`, 'i').test(html);
}

function findSitemapLocations(sitemap) {
  return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((match) => match[1].trim());
}

function missingRobotsDirectives(visualLabHtml) {
  const robotsMeta = [...visualLabHtml.matchAll(/<meta\b[^>]*>/gi)].find((match) =>
    /\bname=(["'])robots\1/i.test(match[0]),
  );
  const content = robotsMeta?.[0].match(/\bcontent=(["'])(.*?)\1/i)?.[2].toLowerCase() ?? '';

  return ['noindex', 'nofollow'].filter(
    (directive) => !new RegExp(`\\b${directive}\\b`).test(content),
  );
}

export function verifyHomepageExport({ outputDirectory }) {
  const errors = [];
  const publicExports = [];

  for (const { locale, candidates } of localeExports) {
    const html = readFirstExportFile(outputDirectory, candidates);

    if (!html) {
      errors.push(`Missing /${locale} export output.`);
      continue;
    }

    publicExports.push({ locale, html });
  }

  for (const { locale, html } of publicExports) {
    if (!hasApprovedGithubLink(html)) {
      errors.push(`Missing approved GitHub URL in /${locale} export: ${approvedGithubUrl}.`);
    }
    if (/mailto:/i.test(html)) {
      errors.push(`Public export /${locale} contains a mailto link.`);
    }
    if (/<form\b/i.test(html)) {
      errors.push(`Public export /${locale} contains an HTML form.`);
    }
    if (html.includes('INTERNAL_PENDING_CONTENT_SENTINEL')) {
      errors.push(`Public export /${locale} contains INTERNAL_PENDING_CONTENT_SENTINEL.`);
    }
    for (const internalWording of ['ENTRY SIGNAL', 'Enter the Observatory']) {
      if (html.includes(internalWording)) {
        errors.push(`Public export /${locale} contains internal wording: ${internalWording}.`);
      }
    }
  }

  const sitemap = readFirstExportFile(outputDirectory, ['sitemap.xml']);
  if (!sitemap) {
    errors.push('Missing sitemap export output.');
  } else {
    const sitemapLocations = findSitemapLocations(sitemap);
    if (sitemapLocations.some((location) => /(?:^|\/)visual-lab(?:\/|[?#]|$)/i.test(location))) {
      errors.push('Sitemap contains a forbidden Visual Lab URL.');
    }
    for (const location of sitemapLocations) {
      if (/(?:^|\/)(?:en|zh)\/index(?:\.html)?\/?(?:[?#].*)?$/i.test(location)) {
        errors.push(`Sitemap contains a forbidden locale-index URL: ${location}.`);
      }
    }
  }

  const visualLabHtml = readFirstExportFile(outputDirectory, visualLabCandidates);
  if (!visualLabHtml) {
    errors.push('Missing Visual Lab export output.');
  } else {
    for (const directive of missingRobotsDirectives(visualLabHtml)) {
      errors.push(`Visual Lab export is missing ${directive}.`);
    }
  }

  return { errors };
}

function runCli() {
  const scriptDirectory = dirname(fileURLToPath(import.meta.url));
  const outputDirectory = resolve(scriptDirectory, '..', 'out');
  const { errors } = verifyHomepageExport({ outputDirectory });

  if (errors.length === 0) {
    return;
  }

  process.stderr.write(`${errors.join('\n')}\n`);
  process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  runCli();
}
