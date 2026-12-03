import AuthLayout from "@/layouts/auth-layout";

import FormInput from "@/components/shared/form-input";
import {Button } from "@/components/ui/button";

export default function Register() {
	return (
		<AuthLayout heading="Register" subheading="Create a new account">
			<form className="flex flex-col gap-2 mb-3">
				<FormInput type="text" autocomplete="username" name="username" placeholder="Username" />
				<FormInput type="email" autocomplete="email" name="email" placeholder="Email" />
				<FormInput type="password" autocomplete="new-password" name="password" placeholder="Password" />
				<Button type="submit">Register</Button>
			</form>
			<p className="text-sm text-center text-gray-500">Already have an account?  <a href="/auth/login">Login</a>.</p>
		</AuthLayout>
	);
}
