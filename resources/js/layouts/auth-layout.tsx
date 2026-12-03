import BackgroundImage from "@/components/shared/background-image";
import { Link } from "@inertiajs/react";
import { cn } from "@/lib/utils";

interface AuthLayoutProps {
	heading?: string;
	subheading?: string;
	className?: string;
	children: React.ReactNode;
}

/**
 *
 * @param heading The main heading text for the layout.
 * @param subheading The subheading text for the layout.
 * @param className Additional CSS classes to apply to the layout container.
 * @param children The content to be rendered inside the layout.
 * @returns The rendered authentication layout component.
 */
export default function AuthLayout({ children, heading, subheading, className }: AuthLayoutProps) {
	return (
		<BackgroundImage className="min-h-svh flex flex-col items-center justify-center">
			<div className={cn("bg-slate-100/30	p-1 rounded backdrop-blur max-w-84 w-full", className)}>
				<main className="bg-white dark:bg-neutral-900 p-8 rounded-sm">
					<div className="flex flex-col items-center justify-center gap-2 mb-5">
						<h1 className="text-3xl font-semibold">
							<Link href="/" className="flex gap-2 items-center justify-center text-primary hover:opacity-80" title="Go to homepage">
								<img src="/favicon.svg" alt="Logo" className="inline-block size-6" />
								Laravel <span className="italic">Go</span>
							</Link>
						</h1>
						<h2 className="text-xl font-medium text-gray-900 dark:text-gray-300">{heading}</h2>
						<h3 className="text-md text-gray-500">{subheading}</h3>
					</div>
					{children}
				</main>
			</div>
		</BackgroundImage>
	);
}
