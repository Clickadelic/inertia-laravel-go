import AuthLayout from "@/layouts/auth-layout";


import {Button } from "@/components/ui/button";
import FormInput from "@/components/shared/form-input";

export default function Login() {
	return (
		<AuthLayout heading="Login" subheading="Welcome back!">
			<form className="flex flex-col gap-2">
				<FormInput type="text" autocomplete="username" name="username" placeholder="Username" />
				<FormInput type="password" autocomplete="current-password" name="password" placeholder="Password" />
				<Button type="submit">Login</Button>
			</form>
			<a href="/auth/register">Don't have an account? Sign up</a>
		</AuthLayout>
	);
}
