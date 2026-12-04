import { Link } from '@inertiajs/react';

export default function Dashboard({ name }: { name: string }) {
    return (
        <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-4 p-8">
            <h1 className="text-2xl font-semibold">Dashboard</h1>
            <p>Welcome, {name}!</p>
            <Link href="/logout" method="post" as="button" className="self-start underline">
                Log out
            </Link>
        </main>
    );
}
