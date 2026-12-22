import type { NextConfig } from 'next';

// BASE_PATH is only needed when the site lives in a sub-folder, e.g. "/portugues" on GitHub Pages.
const basePath = process.env.BASE_PATH ?? '';

const config: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
export default config;
