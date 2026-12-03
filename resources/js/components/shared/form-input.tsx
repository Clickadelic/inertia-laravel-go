import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export default function FormInput({ className, ...props }: ComponentProps<'input'>){
	return (
		<div className="bg-white/30 dark:bg-slate-900/30 p-1 rounded-sm">
			<Input {...props} className={cn("bg-white dark:bg-neutral-900 rounded-sm px-3 py-2", className)} />
		</div>
	)
}