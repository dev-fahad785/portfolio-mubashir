
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Heading from "./Heading";

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-24 bg-white dark:bg-background">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <Heading
          heading="Contact Me"
          subHeading="Open to AI and ML opportunities"
        />

        <div className="flex flex-col md:flex-row justify-center items-center gap-12 mt-12">
          {/* Social Links Container */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {/* GitHub */}
            <a
              href="https://github.com/MubasharAli-78"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-4 bg-gray-50 dark:bg-gray-800 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              aria-label="GitHub"
            >
              <FaGithub className="text-3xl text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white transition-colors duration-300" />
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/mub-ali"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-4 bg-gray-50 dark:bg-gray-800 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="text-3xl text-gray-700 dark:text-gray-300 group-hover:text-[#0077B5] transition-colors duration-300" />
            </a>
          </div>
        </div>

        <div className="text-center mt-8 text-gray-700 dark:text-gray-300">
          <p>Email: <a className="font-semibold hover:underline" href="mailto:mubasharalisatti@gmail.com">mubasharalisatti@gmail.com</a></p>
          <p>Phone: +92 311 5245902</p>
          <p>Location: Islamabad, Pakistan</p>
          {/* Instagram/X are intentionally omitted because they are not mentioned in the provided CV. */}
        </div>

      </div>
    </section>
  );
};


import SectionWrapper from './SectionWrapper';
export default SectionWrapper(Contact, "contact");
