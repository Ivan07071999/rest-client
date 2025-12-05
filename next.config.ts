// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
// };

// export default nextConfig;

import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/shared/i18n/i18n.ts'); // Путь к i18n.ts

const nextConfig: NextConfig = {};

export default withNextIntl(nextConfig);
