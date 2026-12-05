import AppLogo from "@/components/shared/app-logo";
import ThemeToggle from "@/components/shared/theme-toggle";
import { Link } from "@inertiajs/react";
import { useAuth } from "@/hooks/use-auth";
import { House, LayoutDashboard, UserCircle, DoorStairwell, DoorOpen, CheckCircle2 } from "lucide-react";

export default function PublicHeader() {
	const { user, isAuthenticated } = useAuth();

	return (
		<header className="w-full flex items-center justify-between shadow-lg backdrop-blur mb-12">
			<div className="container mx-auto flex items-center justify-between p-4">
				<AppLogo />
				<nav>
					{isAuthenticated ? (
						<ul className="flex gap-4">
							<li>
								<Link href="/dashboard" className="text-lg flex items-center justify-center gap-2">
									<LayoutDashboard className="size-4" /> Dashboard
								</Link>
							</li>
							<li className="text-lg flex items-center justify-center gap-2">
								<UserCircle className="size-4" />{user?.name}
							</li>
							<li>
								<Link href="/logout" className="text-lg flex items-center justify-center gap-2"><DoorStairwell className="size-4" /> Logout</Link>
							</li>
							<li><ThemeToggle /></li>
						</ul>
					) : (
						<ul className="flex gap-4">
							<li>
								<Link href="/auth/login" className="text-lg flex items-center justify-center gap-2">
									<DoorOpen className="size-4" />Login
								</Link>
							</li>
							<li>
								<Link href="/auth/register" className="text-lg flex items-center justify-center gap-2">
									<CheckCircle2 className="size-4" /> Register
								</Link>
							</li>
							<li><ThemeToggle /></li>
						</ul>
					)}
				</nav>
			</div>
		</header>
	);
}
