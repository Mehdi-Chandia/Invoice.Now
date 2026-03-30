import { FaGithub } from "react-icons/fa";

const About = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="w-full max-w-lg">

                <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center">
                    <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-5">
                        <span className="text-2xl font-bold text-purple-600">M</span>
                    </div>

                    <h1 className="text-2xl font-bold text-gray-800">Muhammad Mehdi</h1>
                    <p className="text-gray-500 text-sm mt-1">Developer & Creator of Invoice</p>

                    <p className="text-gray-500 text-sm mt-6 leading-relaxed">
                        Invoice is a free, open-source tool that lets freelancers and small businesses
                        create and download professional invoices instantly — no login, no signup required.
                    </p>

                    <div className="border-t border-gray-100 mt-8 pt-8">
                        <p className="text-gray-600 text-sm font-medium mb-1">Like this project?</p>
                        <p className="text-gray-400 text-sm mb-5">
                            Star the repo on GitHub or open an issue to suggest a feature.
                        </p>
                        <a
                            href="https://github.com/Mehdi-Chandia"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-full text-sm font-medium hover:bg-gray-700 transition-colors"
                        >
                            <FaGithub size={16} />
                            Support on GitHub
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default About;