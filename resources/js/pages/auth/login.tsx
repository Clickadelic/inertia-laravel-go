import AuthLayout from "@/layouts/auth-layout";
import { Link, useForm } from "@inertiajs/react";
import type { FormEvent } from "react";
import {Button } from "@/components/ui/button";
import FormInput from "@/components/shared/form-input";

export default function Login() {
	const form = useForm({ email: "", password: "" });

	function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		form.post("/auth/login", { onFinish: () => form.reset("password") });
	}

	return (
		<AuthLayout heading="Login" subheading="Welcome back!">
			<form className="flex flex-col gap-2" onSubmit={submit}>
				<FormInput type="email" autoComplete="email" name="email" placeholder="Email" aria-label="Email" value={form.data.email} onChange={(event) => form.setData("email", event.target.value)} />
				{form.errors.email && <p role="alert" className="text-sm text-red-600">{form.errors.email}</p>}
				<FormInput type="password" autoComplete="current-password" name="password" placeholder="Password" aria-label="Password" value={form.data.password} onChange={(event) => form.setData("password", event.target.value)} />
				{form.errors.password && <p role="alert" className="text-sm text-red-600">{form.errors.password}</p>}
				<Button type="submit" disabled={form.processing}>Login</Button>
			</form>
			<Link href="/auth/register">Don't have an account? Sign up</Link>
		</AuthLayout>
	);
}
