// Registry names shown on package links; unknown hosts fall back to the
// locale's generic "Package" label. Kept free of the project catalog so
// client components can import it without bundling every entry.
const PACKAGE_REGISTRY_LABELS: Record<string, string> = {
  'npmjs.com': 'npm',
  'registry.npmjs.org': 'npm',
  'npm.pkg.github.com': 'GitHub Packages',
  'pub.dev': 'pub.dev',
  'central.sonatype.com': 'Maven Central',
  'pypi.org': 'PyPI',
  'crates.io': 'crates.io',
  'hex.pm': 'Hex',
  'nuget.org': 'NuGet',
  'packagist.org': 'Packagist',
  'rubygems.org': 'RubyGems',
}

export const getPackageLabel = (url: string, fallbackLabel: string): string => {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '')
    return PACKAGE_REGISTRY_LABELS[host] ?? fallbackLabel
  } catch {
    return fallbackLabel
  }
}
