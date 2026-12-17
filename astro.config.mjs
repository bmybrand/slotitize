// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The address of the single business page before every business had its own.
	redirects: { '/business-profile': '/business/sunday-studio' },
	devToolbar: {
		enabled: false,
	},
});
