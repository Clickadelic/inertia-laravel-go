import { Link } from "@inertiajs/react";
import { cn } from "@/lib/utils";

interface AppLogoProps {
	className?: string;
}

export default function AppLogo({ className }: AppLogoProps) {
	return (
		<h1>
			<Link href="/" className={cn("flex items-center justify-start gap-2 text-xl text-neutral-800 dark:text-neutral-200", className)}>
				<img src="/favicon.svg" alt="Laravel Go" className="inline-block size-6" />
				Laravel <span className="italic">Go</span>
			</Link>
		</h1>
	);
}
