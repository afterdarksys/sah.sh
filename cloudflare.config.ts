import { defineConfig, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "sah-sh-site",
		compatibilityDate: "2026-11-23",
		workersDev: false,
		previewUrls: false,
		assets: {
			htmlHandling: "auto-trailing-slash",
			notFoundHandling: "404-page",
		},
		// Zone routes (zone sah.sh) run before the proxied CNAMEs to the Pages
		// project sah-sh; removing them falls back to Pages.
		triggers: [
			triggers.fetch({ pattern: "sah.sh/*", zone: "3899347e9a09a4070f5e54eb0d9582aa" }),
			triggers.fetch({ pattern: "www.sah.sh/*", zone: "3899347e9a09a4070f5e54eb0d9582aa" }),
		],
	},
});
