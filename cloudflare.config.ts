import { bindings, defineConfig } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env.example. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "slinky",
		compatibilityDate: "2026-04-22",
		entrypoint: "src/index.js",
		observability: {
			enabled: true,
		},
		env: {
			CONAME: bindings.text("PSK NA"),
			COURL: bindings.text("https://psk.jp.net"),
			COED: bindings.text("partavocado.cc"),
			LOEN: bindings.text("*"),
			"slinky-clicks-remote": bindings.analyticsEngineDataset({
				name: "slinky_clicks",
			}),
			"slinky-links": bindings.kv({}),
			ATTEMPTS: bindings.rateLimit({
				namespace: "7541",
				simple: {
					limit: 10,
					period: 60,
				},
			}),
			assets: bindings.assets(),
		},
	},
});
