import Link from 'next/link';

const Navbar = () => {
    return (
        <nav className="sticky top-0 bg-white shadow">
            <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                <div className="text-xl font-bold">Portfolio</div>
                <div className="space-x-4">
                    <Link href="/" className="text-gray-700 hover:text-blue-500">Home</Link>
                    <Link href="/about" className="text-gray-700 hover:text-blue-500">About</Link>
                    <Link href="/projects" className="text-gray-700 hover:text-blue-500">Projects</Link>
                    <Link href="/contact" className="text-gray-700 hover:text-blue-500">Contact</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;