
import Card from './Card';
import Heading from './Heading';
import { projectData } from '../data/projects';

const Projects = () => {
    const filteredProjects = projectData;

    return (
        <div id='projects' className="py-20 px-4 min-h-screen bg-gray-50/50 dark:bg-background">
            <div className="max-w-7xl mx-auto">
                <Heading
                    heading="Projects"
                    subHeading={`Showcasing ${projectData.length} projects across different technologies`}
                />

                {/* Projects Grid with enhanced layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 justify-items-center">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={index}
                            className="w-full animate-in fade-in slide-in-from-bottom-4 duration-700"
                            style={{
                                animationDelay: `${index * 100}ms`,
                                animationFillMode: 'both'
                            }}
                        >
                            <Card
                                title={project.title}
                                description={project.description}
                                features={project.features}
                                tags={project.tags}
                                btn2Text={project.liveDemoLink !== '#' ? "Live Demo" : null}
                                btn2Url={project.liveDemoLink}
                            />
                        </div>
                    ))}
                </div>

                {/* No projects message */}
                {filteredProjects.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-gray-500 dark:text-gray-400 text-lg">No projects found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
};


import SectionWrapper from './SectionWrapper';
export default SectionWrapper(Projects, "projects");