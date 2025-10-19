import React from 'react';

const AboutPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-4">À propos de moi</h1>
            <p className="text-lg mb-4">
                Je suis un développeur passionné par la création de solutions web innovantes. 
                Mon parcours m'a permis d'acquérir des compétences solides en développement front-end et back-end.
            </p>
            <p className="text-lg mb-4">
                J'aime travailler avec des technologies modernes comme Next.js et Tailwind CSS pour créer des applications réactives et esthétiques.
            </p>
            <p className="text-lg">
                En dehors du développement, j'apprécie la photographie et le design graphique, ce qui m'aide à apporter une touche créative à mes projets.
            </p>
        </div>
    );
};

export default AboutPage;