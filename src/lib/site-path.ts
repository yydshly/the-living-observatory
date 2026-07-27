export function withSiteBasePath(path: string): string {
  const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, '') ?? '';

  if (!configuredBasePath || !path.startsWith('/')) {
    return path;
  }

  return `${configuredBasePath}${path}`;
}
