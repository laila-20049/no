import ProjectCard from '@/components/ProjectCard';

const ProjectsPage = () => {
    return (
        <div className="container mx-auto px-4">
            <h1 className="text-3xl font-bold my-8">Projects</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Example ProjectCard components */}
                <ProjectCard 
                    image="/path/to/image1.jpg" 
                    title="Project 1" 
                    description="Description of project 1." 
                    link="/projects/project1" 
                />
                <ProjectCard 
                    image="/path/to/image2.jpg" 
                    title="Project 2" 
                    description="Description of project 2." 
                    link="/projects/project2" 
                />
                <ProjectCard 
                    image="/path/to/image3.jpg" 
                    title="Project 3" 
                    description="Description of project 3." 
                    link="/projects/project3" 
                />
                {/* Add more ProjectCard components as needed */}
            </div>
        </div>
    );
};

export default ProjectsPage;