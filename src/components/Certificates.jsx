import Card from './Card';
import Heading from './Heading';
import { certificateData } from '../data/certificates';

const Certificates = () => {
    const filteredCertificates = certificateData;

    return (
        <div id='certificates' className="py-20 px-4 min-h-screen bg-white dark:bg-background">
            <div className="max-w-7xl mx-auto">
                <Heading heading={"Certifications"} subHeading={`Certifications I Have ${certificateData.length}`}/>

                {/* Certificates Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 justify-items-center">
                    {filteredCertificates.map((certificate, index) => (
                        <div
                            key={`${certificate.title}-${index}`}
                            className="w-full animate-in fade-in slide-in-from-bottom-4 duration-700"
                            style={{
                                animationDelay: `${index * 100}ms`,
                                animationFillMode: 'both'
                            }}
                        >
                            <Card
                                image={certificate.image}
                                title={certificate.title}
                                tags={certificate.tags}
                                btnText={'View Certificate'}
                                btn2Text={false}
                                btn1Url={certificate.githubLink}
                            />
                        </div>
                    ))}
                </div>

                {filteredCertificates.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-gray-500 dark:text-gray-400 text-lg">No certifications found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
};


import SectionWrapper from './SectionWrapper';
export default SectionWrapper(Certificates, "certificates");
