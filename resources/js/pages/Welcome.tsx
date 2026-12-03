import { useEffect, useRef, useState } from "react";
import PublicLayout from "@/layouts/public-layout";

interface Props {
	laravelVersion: string;
}

export default function Welcome({ laravelVersion }: Props) {
	return (
		<PublicLayout>
			<>Welcome to Laravel with Go.</>
		</PublicLayout>
	);
}
