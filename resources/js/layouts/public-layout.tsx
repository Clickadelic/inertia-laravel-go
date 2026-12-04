import PublicHeader from "@/components/shared/public-header";
import PublicFooter from "@/components/shared/public-footer";
import BackgroundImage from "@/components/shared/background-image";
interface PublicLayoutProps {
	children: React.ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
	return (
		<BackgroundImage className="min-h-svh flex flex-col items-center justify-center w-full bg-neutral-200 dark:bg-neutral-900">
			<PublicHeader />
			<main className="container mx-auto grow p-3">{children}</main>
			<PublicFooter />
		</BackgroundImage>
	);
}
