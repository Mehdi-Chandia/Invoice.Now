import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="w-full text-white bg-purple-700 border-t border-gray-200 py-6 px-8">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className=" text-sm">
                    © {new Date().getFullYear()} <span className="font-bold text-gray-700">Invoice.Now</span> All rights reserved.
                </p>

                <div className="flex items-center gap-5">
                    <a
                        href="https://github.com/Mehdi-Chandia"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gray-600  transition-colors"
                    >
                        <FaGithub size={20} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/muhammad-mehdi-b08a753bb/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue-600 transition-colors"
                    >
                        <FaLinkedin size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;