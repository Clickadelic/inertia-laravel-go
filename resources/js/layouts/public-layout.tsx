import PublicHeader from "@/components/shared/public-header";
import PublicFooter from "@/components/shared/public-footer";

interface PublicLayoutProps {
	children: React.ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
	return (
		<div className="min-h-svh flex flex-col items-center justify-center w-full bg-slate-200 dark:bg-slate-900">
			<PublicHeader />
			<main className="container mx-auto grow p-3">{children}</main>
			<PublicFooter />
		</div>
	);
}
