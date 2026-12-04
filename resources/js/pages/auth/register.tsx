import AuthLayout from "@/layouts/auth-layout";
import { Link, useForm } from "@inertiajs/react";
import type { ChangeEvent } from "react";
import FormInput from "@/components/shared/form-input";
import { Button } from "@/components/ui/button";

export default function Register() {
	const form = useForm({ name: "", email: "", password: "", password_confirmation: "" });

	function submit(event: ChangeEvent<HTMLFormElement>) {
		event.preventDefault();
		form.post("/auth/register", { onFinish: () => form.reset("password", "password_confirmation") });
	}

	return (
		<AuthLayout heading="Register" subheading="Create a new account">
			<form className="flex flex-col gap-2 mb-3" onSubmit={submit}>
				<FormInput type="text" autoComplete="name" name="name" placeholder="Name" aria-label="Name" value={form.data.name} onChange={event => form.setData("name", event.target.value)} />
				{form.errors.name && (
					<p role="alert" className="text-sm text-destructive">
						{form.errors.name}
					</p>
				)}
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
					<p role="alert" className="text-sm text-destructive">
						{form.errors.email}
					</p>
				)}
				<FormInput
					type="password"
					autoComplete="new-password"
					name="password"
					placeholder="Password"
					aria-label="Password"
					value={form.data.password}
					onChange={event => form.setData("password", event.target.value)}
				/>
				{form.errors.password && (
					<p role="alert" className="text-sm text-destructive">
						{form.errors.password}
					</p>
				)}
				<FormInput
					type="password"
					autoComplete="new-password"
					name="password_confirmation"
					placeholder="Confirm password"
					aria-label="Confirm password"
					value={form.data.password_confirmation}
					onChange={event => form.setData("password_confirmation", event.target.value)}
				/>
				{form.errors.password_confirmation && (
					<p role="alert" className="text-sm text-destructive">
						{form.errors.password_confirmation}
					</p>
				)}
				<Button type="submit" disabled={form.processing}>
					Register
				</Button>
			</form>
			<p className="text-sm text-center text-gray-500">
				Already have an account?{" "}
				<Link href="/auth/login" className="text-sm text-center text-primary hover:underline">
					Login
				</Link>
				.
			</p>
		</AuthLayout>
	);
}
