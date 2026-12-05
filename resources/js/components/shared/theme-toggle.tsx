import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { BsGear } from "react-icons/bs";
import { useTheme } from "@/components/shared/theme-provider";
import { cn } from "@/lib/utils";


interface ThemeToggleProps {
	className?: string;
}

/**
 * 
 * @param className The class name to apply to the dropdown menu trigger.
 * @returns A theme toggle element that allows the user to switch between light, dark, and system themes.
 */

export default function ThemeToggle({ className }: ThemeToggleProps) {
	const { theme, setTheme } = useTheme();
	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={
					<Button
						size="icon"
						className="border border-transparent sm:border-primary hover:cursor-pointer hover:border-primary hover:text-primary-foreground dark:hover:text-primary-foreground dark:hover:border-primary"
					/>
				}
			>
				<Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
				<Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
				<span className="sr-only">Theme umschalten</span>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="mt-3 sm:w-36 bg-white/30 dark:bg-neutral-800/30 p-1 rounded-lg backdrop backdrop-blur border-0">
				<div className="bg-white dark:bg-neutral-800 p-1 rounded-lg">
					<DropdownMenuItem
						onClick={() => setTheme("light")}
						className="p-2 hover:cursor-pointer text-neutral-800 dark:text-neutral-200 hover:text-primary"
					>
						<Sun className="size-[1.2rem] scale-100 rotate-0 transition-all dark:-rotate-90" /> Hell
					</DropdownMenuItem>
					<DropdownMenuItem
						onClick={() => setTheme("dark")}
						className="p-2 hover:cursor-pointer text-neutral-800 dark:text-neutral-200 hover:text-primary"
					>
						<Moon className="size-[1.2rem] scale-100 rotate-0 transition-all dark:-rotate-90" /> Dunkel
					</DropdownMenuItem>
					<DropdownMenuItem
						onClick={() => setTheme("system")}
						className="p-2 hover:cursor-pointer text-neutral-800 dark:text-neutral-200 hover:text-primary"
					>
						<BsGear className="size-[1.2rem] scale-100 rotate-0 transition-all" /> System
					</DropdownMenuItem>
				</div>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
