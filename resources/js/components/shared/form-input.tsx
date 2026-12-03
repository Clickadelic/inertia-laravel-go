import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface InputProps {
	type?: "text" | "password" | "email" | "number" | "tel" | "url" | "";
	name: string;
	autocomplete?: string;
	placeholder?: string;
	className?: string;
}

export default function FormInput({ className, type, placeholder, name, autocomplete }: InputProps){
	return (
		<div className="bg-white/30 dark:bg-slate-900/30 p-1 rounded-sm">
			<Input name={name} type={type ?? "text"} placeholder={placeholder ?? "Placeholder"} className={cn("bg-white dark:bg-neutral-900 rounded-sm px-3 py-2", className)} />
		</div>
	)
}