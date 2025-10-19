import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const HomePage = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center p-8">
                <div>
                    <h1 className="text-4xl font-bold mb-4">Bienvenue sur mon portfolio</h1>
                    <p className="mb-6">Je suis un développeur passionné, prêt à partager mes projets avec vous.</p>
                    <img src="/profile.jpg" alt="Mon profil" className="rounded-full w-32 h-32 mx-auto mb-4" />
                    <a href="#projects" className="bg-white text-blue-500 px-4 py-2 rounded hover:bg-gray-200 transition">
                        Voir mes projets
                    </a>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;