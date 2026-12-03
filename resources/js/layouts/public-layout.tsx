import ThemeToggle from "@/components/shared/theme-toggle";
import { Link } from "@inertiajs/react";
import AppLogo from "@/components/shared/app-logo";

interface PublicLayoutProps {
	children: React.ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
	return (
		<div className="min-h-svh flex flex-col items-center justify-center w-full bg-slate-200 dark:bg-slate-900">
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
			<main className="container mx-auto grow p-3">{children}</main>
			<footer className="w-full flex items-center justify-center p-3">
				<div className="container mx-auto text-center">Footer</div>
			</footer>
		</div>
	);
}
