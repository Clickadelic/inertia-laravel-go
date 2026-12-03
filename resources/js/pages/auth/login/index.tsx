export default function index() {
	return (
		<div>
			<form className="flex flex-col gap-2">
				<input type="text" name="username" placeholder="Username" />
				<input type="password" name="password" placeholder="Password" />
				<button type="submit">Login</button>
			</form>
		</div>
	);
}
