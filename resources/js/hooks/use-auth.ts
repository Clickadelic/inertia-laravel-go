import { usePage } from "@inertiajs/react";

interface User {
    id: number;
    name: string;
    email: string;
}

type SharedProps = {
    auth: {
        user: User | null;
    };
};

export function useAuth() {
    const { auth } = usePage<SharedProps>().props;

    return {
        user: auth.user,
        isAuthenticated: !!auth.user,
    };
}