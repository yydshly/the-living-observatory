import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { contentRegistry, pendingObservations } from '../../src/content/examples';
import { getPublicFieldNotes, getPublicObservations } from '../../src/content/access';

const examplesPath = path.resolve(process.cwd(), 'src/content/examples.ts');
const researchDirectory = path.resolve(process.cwd(), 'docs/research');
const publicationCandidatesPath = path.join(
  researchDirectory,
  'phase-2-source-records-publication-candidates.md',
);
const aiFrontierRadarReadmeUrl =
  'https://github.com/yydshly/ai-frontier-radar/blob/bcbcf66adbd6fbd17ce922498ded37af303de823/README.md';

const aiFrontierRadarResearchDocuments = [
  'ai-frontier-radar-evidence-map.md',
  'ai-frontier-radar-claim-matrix.md',
  'ai-frontier-radar-narrative-draft.md',
] as const;

const videoCapabilityLabResearchDocuments = [
  'video-capability-lab-evidence-map.md',
  'video-capability-lab-claim-matrix.md',
  'video-capability-lab-narrative-draft.md',
] as const;

const videoCapabilityLabPrimaryReadmeUrl =
  'https://github.com/yydshly/share-get-video/blob/edd3c22d777c32fd67c4028483297c31995e0a3b/README.md';
const videoCapabilityLabSupportingReadmeUrl =
  'https://github.com/yydshly/chalk-news-video/blob/c03f0fcf8c841b8806ce6b3b212b825469bdef3a/README.md';

const mcp2099AgentConsoleReadmeUrl =
  'https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md';

const mcp2099AgentConsoleResearchDocuments = [
  'mcp-2099-agent-console-evidence-map.md',
  'mcp-2099-agent-console-claim-matrix.md',
  'mcp-2099-agent-console-narrative-draft.md',
] as const;

const readResearchDocument = (name: (typeof aiFrontierRadarResearchDocuments)[number]): string =>
  fs.readFileSync(path.join(researchDirectory, name), 'utf8');

const readVideoCapabilityLabResearchDocument = (
  name: (typeof videoCapabilityLabResearchDocuments)[number],
): string => fs.readFileSync(path.join(researchDirectory, name), 'utf8');

const readMcp2099AgentConsoleResearchDocument = (
  name: (typeof mcp2099AgentConsoleResearchDocuments)[number],
): string => {
  const documentPath = path.join(researchDirectory, name);
  return fs.existsSync(documentPath) ? fs.readFileSync(documentPath, 'utf8') : '';
};

const readPublicationCandidates = (): string =>
  fs.existsSync(publicationCandidatesPath)
    ? fs.readFileSync(publicationCandidatesPath, 'utf8')
    : '';

type SourceSnapshot = {
  repository: string;
  commitSha: string;
  readmeUrl: string;
  associatedObservationId: string;
};

const stringProperty = (node: ts.ObjectLiteralExpression, name: string): string => {
  const property = node.properties.find(
    (candidate): candidate is ts.PropertyAssignment =>
      ts.isPropertyAssignment(candidate) &&
      (ts.isIdentifier(candidate.name) || ts.isStringLiteral(candidate.name)) &&
      candidate.name.text === name,
  );

  if (!property || !ts.isStringLiteral(property.initializer)) {
    throw new Error(`Expected ${name} to be a string property.`);
  }

  return property.initializer.text;
};

const sourceModuleFromText = (sourceText: string): ts.SourceFile =>
  ts.createSourceFile(examplesPath, sourceText, ts.ScriptTarget.Latest, true);

const sourceModule = (): ts.SourceFile =>
  sourceModuleFromText(fs.readFileSync(examplesPath, 'utf8'));

const phase2SourceRecordsDeclaration = (): ts.VariableDeclaration => {
  const sourceFile = sourceModule();
  const declaration = sourceFile.statements
    .filter(ts.isVariableStatement)
    .flatMap((statement) => statement.declarationList.declarations)
    .find(
      (candidate) =>
        ts.isIdentifier(candidate.name) && candidate.name.text === 'phase2SourceRecords',
    );

  if (!declaration || !declaration.initializer) {
    throw new Error('Expected a private phase2SourceRecords declaration.');
  }

  return declaration;
};

const phase2SourceRecords = (): SourceSnapshot[] => {
  const declaration = phase2SourceRecordsDeclaration();

  const initializer = ts.isAsExpression(declaration.initializer)
    ? declaration.initializer.expression
    : declaration.initializer;

  if (!ts.isArrayLiteralExpression(initializer)) {
    throw new Error('Expected phase2SourceRecords to be an array literal.');
  }

  return initializer.elements.map((element) => {
    if (!ts.isObjectLiteralExpression(element)) {
      throw new Error('Expected each phase 2 source record to be an object literal.');
    }

    return {
      repository: stringProperty(element, 'repository'),
      commitSha: stringProperty(element, 'commitSha'),
      readmeUrl: stringProperty(element, 'readmeUrl'),
      associatedObservationId: stringProperty(element, 'associatedObservationId'),
    };
  });
};

const isExported = (node: ts.Node): boolean =>
  (ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export) !== 0 ||
  ts.isExportDeclaration(node) ||
  ts.isExportAssignment(node);

const referencesPhase2SourceRecords = (node: ts.Node): boolean => {
  let referenceFound = false;
  const visit = (candidate: ts.Node): void => {
    if (ts.isIdentifier(candidate) && candidate.text === 'phase2SourceRecords') {
      referenceFound = true;
      return;
    }

    ts.forEachChild(candidate, visit);
  };

  visit(node);
  return referenceFound;
};

describe('Phase 2 source-record boundary', () => {
  it('records the three source-bound publication candidates and keeps OH-03 pending', () => {
    const candidates = readPublicationCandidates();

    expect(candidates).toContain('# Phase 2 Source Records Publication Candidates');
    expect(candidates).toContain('OH-02');
    expect(candidates).toContain('ai-frontier-radar');
    expect(candidates).toContain('oh02-ai-frontier-radar-readme');
    expect(candidates).toContain('OH-04');
    expect(candidates).toContain('video-capability-lab');
    expect(candidates).toContain('oh04-video-capability-lab-readme');
    expect(candidates).toContain('oh04-chalk-news-video-readme');
    expect(candidates).toContain('OH-05');
    expect(candidates).toContain('mcp-2099-agent-console');
    expect(candidates).toContain('oh05-mcp-2099-agent-console-readme');
    expect(candidates).toContain('OH-03');
    expect(candidates).toContain('Pending — not public');

    for (const gate of [
      'Bilingual narrative',
      'Commit-pinned source',
      'Registered evidence asset',
      'Public availability',
      'Asset governance',
      'Technical limits',
      'Excluded claims',
    ]) {
      expect(candidates).toContain(gate);
    }

    expect(candidates).toContain('No media assets or performance metrics are included.');
    expect(candidates).toContain(
      'Source-record visibility is not a runtime-completeness endorsement.',
    );
  });

  it('keeps OH-05 Local Mock evidence bilingual and distinguishes future remote integration', () => {
    const documents = mcp2099AgentConsoleResearchDocuments.map(
      readMcp2099AgentConsoleResearchDocument,
    );
    const [evidenceMap, claimMatrix, narrativeDraft] = documents;
    const combinedDocuments = documents.join('\n');

    expect(combinedDocuments).toContain('OH-05');
    expect(combinedDocuments).toContain(mcp2099AgentConsoleReadmeUrl);
    expect(combinedDocuments).toContain('2c9a399513b00e5c250e8e363207af97538d4c6b');
    expect(evidenceMap).toContain('MCP-E-001');
    expect(evidenceMap).toContain('React/WebGL');
    expect(evidenceMap).toContain('shared Agent Platform contract');
    expect(evidenceMap).toContain('Local Mock adapter');
    expect(evidenceMap).toContain('future remote adapter');
    expect(claimMatrix).toContain('Confirmed');
    expect(claimMatrix).toContain('Partial');
    expect(claimMatrix).toContain('Hypothesis');
    expect(claimMatrix).toContain('Not verified');
    expect(claimMatrix).toContain('Local Mock');
    expect(claimMatrix).toContain('remote adapter');

    for (const sectionName of [
      'Signal / 信号',
      'Question / 问题',
      'Hypothesis / 假设',
      'Experiment / 实验',
      'Experience / 体验',
      'Discovery / 发现',
      'Next Unknown / 下一未知',
    ]) {
      expect(narrativeDraft).toContain(`## ${sectionName}`);
    }

    for (const prohibitedClaim of [
      'live backend',
      'production agent',
      'runtime events are real',
      'customer use',
      'business deployment',
      'operational reliability',
    ]) {
      expect(combinedDocuments.toLowerCase()).not.toContain(prohibitedClaim);
    }

    for (const document of documents) {
      expect(document).toMatch(/[A-Za-z]{4,}/);
      expect(document).toMatch(/[\u4e00-\u9fff]/);
    }
  });

  it('keeps OH-04 Video Capability Lab evidence bilingual and source-bounded', () => {
    const documents = videoCapabilityLabResearchDocuments.map(
      readVideoCapabilityLabResearchDocument,
    );
    const [evidenceMap, claimMatrix, narrativeDraft] = documents;
    const combinedDocuments = documents.join('\n');

    expect(combinedDocuments).toContain('OH-04');
    expect(combinedDocuments).toContain(videoCapabilityLabPrimaryReadmeUrl);
    expect(combinedDocuments).toContain(videoCapabilityLabSupportingReadmeUrl);
    expect(combinedDocuments).toContain('edd3c22d777c32fd67c4028483297c31995e0a3b');
    expect(combinedDocuments).toContain('c03f0fcf8c841b8806ce6b3b212b825469bdef3a');
    expect(evidenceMap).toContain('Primary source / 主要来源');
    expect(evidenceMap).toContain('Supporting source / 支持来源');
    expect(evidenceMap).toMatch(/VCL-E-\d{3}/);
    expect(evidenceMap).toContain('Real');
    expect(evidenceMap).toContain('Manual');
    expect(evidenceMap).toContain('Mock');
    expect(evidenceMap).toContain('Reserved');
    expect(claimMatrix).toContain('Primary source / 主要来源');
    expect(claimMatrix).toContain('Supporting source / 支持来源');
    expect(claimMatrix).toContain('Excluded capabilities / 排除能力');

    for (const sectionName of [
      'Signal / 信号',
      'Question / 问题',
      'Hypothesis / 假设',
      'Experiment / 实验',
      'Experience / 体验',
      'Discovery / 发现',
      'Next Unknown / 下一个未知',
    ]) {
      expect(narrativeDraft).toContain(`## ${sectionName}`);
    }

    expect(narrativeDraft).toContain('# Video Capability Lab');
    expect(narrativeDraft).toContain('Emotion Cinema');
    expect(combinedDocuments).not.toContain('all eight routes are real');
    expect(combinedDocuments).not.toContain('production-quality');

    for (const document of documents) {
      expect(document).toMatch(/[A-Za-z]{4,}/);
      expect(document).toMatch(/[\u4e00-\u9fff]/);
    }
  });

  it('keeps OH-02 research records bilingual, traceable, and source-bounded', () => {
    const documents = aiFrontierRadarResearchDocuments.map(readResearchDocument);
    const [evidenceMap, claimMatrix, narrativeDraft] = documents;
    const combinedDocuments = documents.join('\n');

    expect(combinedDocuments).toContain('OH-02');
    expect(combinedDocuments).toContain(aiFrontierRadarReadmeUrl);
    expect(combinedDocuments).toContain('bcbcf66adbd6fbd17ce922498ded37af303de823');
    expect(evidenceMap).toContain('AFR-E-001');
    expect(evidenceMap).toContain('AFR-E-002');
    expect(evidenceMap).toContain('AFR-E-003');
    expect(claimMatrix).toContain('Confirmed');
    expect(claimMatrix).toContain('Partial');
    expect(claimMatrix).toContain('Hypothesis');
    expect(claimMatrix).toContain('Not verified');

    for (const sectionName of [
      'Signal',
      'Question',
      'Hypothesis',
      'Experiment',
      'Experience',
      'Discovery',
      'Next Unknown',
    ]) {
      expect(narrativeDraft).toContain(`## ${sectionName}`);
    }

    for (const document of documents) {
      expect(document).toMatch(/[A-Za-z]{4,}/);
      expect(document).toMatch(/[\u4e00-\u9fff]/);
    }
  });

  it('keeps the approved commit-pinned README snapshots private and exact', () => {
    const records = phase2SourceRecords();

    expect(records).toEqual([
      {
        repository: 'yydshly/ai-frontier-radar',
        commitSha: 'bcbcf66adbd6fbd17ce922498ded37af303de823',
        readmeUrl:
          'https://github.com/yydshly/ai-frontier-radar/blob/bcbcf66adbd6fbd17ce922498ded37af303de823/README.md',
        associatedObservationId: 'OH-02',
      },
      {
        repository: 'yydshly/share-get-video',
        commitSha: 'edd3c22d777c32fd67c4028483297c31995e0a3b',
        readmeUrl:
          'https://github.com/yydshly/share-get-video/blob/edd3c22d777c32fd67c4028483297c31995e0a3b/README.md',
        associatedObservationId: 'OH-04',
      },
      {
        repository: 'yydshly/chalk-news-video',
        commitSha: 'c03f0fcf8c841b8806ce6b3b212b825469bdef3a',
        readmeUrl:
          'https://github.com/yydshly/chalk-news-video/blob/c03f0fcf8c841b8806ce6b3b212b825469bdef3a/README.md',
        associatedObservationId: 'OH-04',
      },
      {
        repository: 'yydshly/mcp-2099-agent-console',
        commitSha: '2c9a399513b00e5c250e8e363207af97538d4c6b',
        readmeUrl:
          'https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md',
        associatedObservationId: 'OH-05',
      },
    ]);
    expect(
      records.every(
        ({ commitSha, readmeUrl }) =>
          readmeUrl ===
          `https://github.com/${readmeUrl.split('/')[3]}/${readmeUrl.split('/')[4]}/blob/${commitSha}/README.md`,
      ),
    ).toBe(true);
    expect(records.map(({ associatedObservationId }) => associatedObservationId)).not.toContain(
      'OH-03',
    );
  });

  it('keeps source-record data out of exported APIs', () => {
    const declaration = phase2SourceRecordsDeclaration();
    const declarationStatement = declaration.parent.parent;

    expect(ts.isVariableStatement(declarationStatement)).toBe(true);
    expect(isExported(declarationStatement)).toBe(false);
    expect(sourceModule().statements.filter(isExported).some(referencesPhase2SourceRecords)).toBe(
      false,
    );
  });

  it.each([
    ['named export lists', 'const phase2SourceRecords = [];\nexport { phase2SourceRecords };'],
    ['default exports', 'const phase2SourceRecords = [];\nexport default phase2SourceRecords;'],
  ])('recognizes phase2SourceRecords in %s', (_exportForm, sourceText) => {
    expect(
      sourceModuleFromText(sourceText)
        .statements.filter(isExported)
        .some(referencesPhase2SourceRecords),
    ).toBe(true);
  });

  it('publishes only the approved Phase 2 source records and keeps OH-03 pending', () => {
    expect(pendingObservations.map(({ missionId }) => missionId)).toEqual(['OH-03']);
    expect(getPublicObservations().map(({ missionId }) => missionId)).toEqual([
      'OH-01',
      'OH-02',
      'OH-04',
      'OH-05',
    ]);
    for (const record of getPublicObservations().filter(({ missionId }) => missionId !== 'OH-01')) {
      expect(record.readiness).toBe('ready');
      expect(record.projectStatus).toBe('active');
      expect(record.publicationStatus).toBe('published');
      expect(record.publicationDate).toBe('2026-07-27');
      expect(record.relatedFieldNoteIds).toEqual([]);
      expect(record.externalLinks).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            url: expect.stringMatching(
              /^https:\/\/github\.com\/.*\/blob\/[a-f0-9]{40}\/README\.md$/,
            ),
          }),
        ]),
      );
    }
    expect(
      getPublicFieldNotes().every(
        ({ relatedObservationIds }) => !relatedObservationIds.includes('OH-03'),
      ),
    ).toBe(true);
    expect(
      contentRegistry.assets.every(
        ({ associatedObservationIds }) => !associatedObservationIds.includes('OH-03'),
      ),
    ).toBe(true);
  });
});
