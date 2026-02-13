import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans">
            <main className="flex-grow w-full max-w-md mx-auto p-4 flex flex-col">
                {children}
            </main>
        </div>
    );
}
