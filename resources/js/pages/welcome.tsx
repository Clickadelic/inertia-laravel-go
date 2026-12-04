import { useEffect, useRef, useState } from "react";
import PublicLayout from "@/layouts/public-layout";


export default function Welcome() {
	return (
		<PublicLayout>
			<div className="max-w-2xl backdrop-blur dark:bg-neutral-800 mx-auto p-5 rounded">
				<h3 className="text-3xl text-center my-8">Welcome to Laravel with Go.</h3>
				<div className="mx-auto max-w-2xl p-9 rounded bg-white shadow dark:bg-neutral-800">
					<p className="text-2xl font-medium text-center mb-3">This project contains:</p>
					<ul className="list-disc ml-24">
						<li>3 different layouts (public, dashboard, auth)</li>
						<li>Auth object for user authentication</li>
						<li>Theme toggle component for switching between light, dark, and system themes</li>
						<li>Shad CN as a component library</li>
						<li>Lucide React & React Icons for iconography</li>
					</ul>
				</div>
			</div>
		</PublicLayout>
	);
}
