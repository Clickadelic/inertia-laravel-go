import AuthLayout from "@/layouts/auth-layout";
import { Link, useForm } from "@inertiajs/react";
import type { ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import FormInput from "@/components/shared/form-input";

export default function ResetPassword() {
	const form = useForm({ email: "", password: "" });

	function submit(event: ChangeEvent<HTMLFormElement>) {
		event.preventDefault();
		form.post("/auth/reset-password", { onFinish: () => form.reset("password") });
	}

	return (
		<AuthLayout heading="Reset Password" subheading="Enter your email to reset your password">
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
					<p role="alert" className="text-sm text-red-600">
						{form.errors.email}
					</p>
				)}
				<Button type="submit" disabled={form.processing}>
					Reset Password
				</Button>
			</form>
			<p className="text-sm text-center text-gray-500">
				Already have an account?{" "}
				<Link href="/auth/login" className="text-sm text-center text-primary hover:underline">
					Back to login
				</Link>
			</p>
		</AuthLayout>
	);
}
