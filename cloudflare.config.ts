import { defineConfig } from 'cf/config';

export default defineConfig(() => ({
	worker: {
		name: 'thani-sh',
		compatibilityDate: '2026-12-24'
	}
}));
