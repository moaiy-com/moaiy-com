/**
 * Canonical product license and governance facts for website copy.
 * Keep page, SEO, and LLM text aligned with these statements.
 */
export const productLicense = {
  name: 'Elastic License 2.0',
  shortName: 'ELv2',
  url: 'https://www.elastic.co/licensing/elastic-license',
  historicalCutoff: 'v1.0.7',
  mitName: 'MIT License',
  mitUrl: 'https://opensource.org/licenses/MIT',
  githubLicenseUrl: 'https://github.com/moaiy-com/moaiy/blob/main/LICENSE',
  issuesUrl: 'https://github.com/moaiy-com/moaiy/issues',
  securityEmail: 'security@moaiy.com',
  paidFeatureName: 'Hardware Key Management',
} as const;

export const licenseSummary =
  `Moaiy is source-available: the source code is public for security and code review. ${productLicense.name} (${productLicense.shortName}) applies starting with the next commercial release. Official releases through ${productLicense.historicalCutoff} remain under the ${productLicense.mitName}. Bundled GnuPG and other third-party open-source components keep their original licenses.`;

export const governanceSummary =
  `Public source is published strictly for external security and code review. Moaiy does not accept external pull requests. Bug reports and security feedback are welcome via GitHub Issues (${productLicense.issuesUrl}) and ${productLicense.securityEmail}.`;

export const pricingSummary =
  `This website does not publish a commercial price. Official releases through ${productLicense.historicalCutoff} remain available under the ${productLicense.mitName}. Pricing for the next commercial release will be published separately.`;
