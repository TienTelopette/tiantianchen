export default function Navbar() {
    return (
        <header className="border-b border-zinc-800">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                <h1 className="text-lg font-semibold">Tiantian Chen</h1>

                <nav className="flex gap-8 text-sm font-medium">
                    <a
                        href="#"
                        className="transition-colors hover:text-zinc-400"
                    >
                        Home
                    </a>
                    <a href="#" className="transition-colors hover:text-zinc-400">About</a>
                    <a href="#" className="transition-colors hover:text-zinc-400">Projects</a>
                    <a href="#" className="transition-colors hover:text-zinc-400">Blog</a>
                    <a href="#" className="transition-colors hover:text-zinc-400">Contact</a>
                </nav>
            </div>
        </header>
    );
}
