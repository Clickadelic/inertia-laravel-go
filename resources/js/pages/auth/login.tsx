import AuthLayout from "@/layouts/auth-layout";
import { Link, useForm } from "@inertiajs/react";
import type { ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import FormInput from "@/components/shared/form-input";

export default function Login() {
	const form = useForm({ email: "", password: "" });

	function submit(event: ChangeEvent<HTMLFormElement>) {
		event.preventDefault();
		form.post("/auth/login", { onFinish: () => form.reset("password") });
	}

	return (
		<AuthLayout heading="Login" subheading="Welcome back!">
			<form className="flex flex-col gap-2 mb-3" onSubmit={submit}>
				<FormInput
					type="email"
					autoComplete="email"
					name="email"
					placeholder="Email"
					aria-label="Email"
					value={form.data.email}
					onChange={event => form.setData("email", event.target.value)}
				/>
				{form.errors.email && (
					<p role="alert" className="text-sm bg-rose-200 border-destructive text-destructive px-2 py-1 rounded-sm mb-3">
						{form.errors.email}
					</p>
				)}
				<FormInput
					type="password"
					autoComplete="current-password"
					name="password"
					placeholder="Password"
					aria-label="Password"
					value={form.data.password}
					onChange={event => form.setData("password", event.target.value)}
				/>
				{form.errors.password && (
					<p role="alert" className="text-sm bg-rose-200 border-destructive text-destructive px-1.5 py-1 rounded-xs mb-3">
						{form.errors.password}
					</p>
				)}
				<Button type="submit" disabled={form.processing}>
					Login
				</Button>
			</form>
			<p className="text-sm text-center text-gray-500">
				Don't have an account?{" "}
				<Link href="/auth/register" className="text-sm text-center text-primary hover:underline">
					Register
				</Link>
			</p>
			<p className="text-sm text-center text-gray-500">
				<Link href="/auth/forgot-password" className="text-sm text-center text-primary hover:underline">
					Reset Password
				</Link>
			</p>
		</AuthLayout>
	);
}
