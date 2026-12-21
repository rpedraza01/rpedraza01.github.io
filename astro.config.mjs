// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/site.ts';

// hCaptcha's widget loads from these hosts, so the policy allows them only when it's switched on.
const hcaptcha = SITE.hcaptcha ? ['https://hcaptcha.com', 'https://*.hcaptcha.com'] : [];

export default defineConfig({
  site: 'https://rodrigopedraza.com',
  integrations: [mdx(), sitemap()],
  security: {
    // Content Security Policy: Astro adds a <meta> tag to every page with hashes for its own
    // scripts and styles, so only code from this site (plus the services below) can run.
    // Test it with `npm run build && npm run preview`; it doesn't apply in `npm run dev`.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        `connect-src 'self' https://api.web3forms.com ${hcaptcha.join(' ')}`.trim(),
        `frame-src ${hcaptcha.length ? hcaptcha.join(' ') : "'none'"}`,
        "form-action 'self' https://api.web3forms.com",
        "object-src 'none'",
        "base-uri 'self'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: {
        resources: ["'self'", ...hcaptcha],
      },
      styleDirective: {
        resources: [
          "'self'",
          ...hcaptcha,
          // The transit map sets colors and animation delays with style="" attributes.
          // Inline style attributes can't run code, so allowing them is low risk.
          { resource: "'unsafe-inline'", kind: 'attribute' },
        ],
      },
    },
  },
});
