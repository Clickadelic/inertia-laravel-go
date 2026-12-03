import AppLogo from "@/components/shared/app-logo";
import ThemeToggle from "@/components/shared/theme-toggle";
import { Link } from "@inertiajs/react";

export default function PublicHeader() {
	return (
		<header className="w-full flex items-center justify-between">
			<div className="container mx-auto flex items-center justify-between p-3">
				<AppLogo />
				<nav>
					<ul className="flex gap-2">
						<li>
							<Link href="/">Home</Link>
						</li>
						<li>
							<ThemeToggle />
						</li>
					</ul>
				</nav>
			</div>
		</header>
	);
}
