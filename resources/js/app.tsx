import "../css/app.css";
import { createInertiaApp } from "@inertiajs/react";
import { ThemeProvider } from "@/components/shared/theme-provider";
void createInertiaApp({
	serverHead: true,
	progress: {
		color: "#1a90fd"
	},
	withApp(app) {
		return (
			<ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
				{app}
			</ThemeProvider>
		);
	}
});
