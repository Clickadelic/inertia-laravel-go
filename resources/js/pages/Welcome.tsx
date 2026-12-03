import { useEffect, useRef, useState } from "react";

interface Props {
	laravelVersion: string;
}

export default function Welcome({ laravelVersion }: Props) {
	return (
		<>
			<div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white text-[#706f6c]">
				<header>
					<h1>Welcome to Laravel for Go.</h1>
				</header>
				<footer className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-4">
					<p>All rights reserved.</p>
				</footer>
			</div>
		</>
	);
}
