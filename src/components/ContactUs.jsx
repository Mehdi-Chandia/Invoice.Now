import { useState } from "react";

const ContactUs = () => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="w-full max-w-lg">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-700">Contact Us</h1>
                    <p className="text-gray-500 mt-2 text-sm">Have a question? We'd love to hear from you.</p>
                </div>

                {submitted ? (
                    <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center">
                        <p className="text-gray-700 font-medium text-lg">Message sent!</p>
                        <p className="text-gray-500 text-sm mt-1">We'll get back to you shortly.</p>
                        <button
                            onClick={() => setSubmitted(false)}
                            className="mt-6 px-6 py-2 bg-purple-600 text-white rounded-full text-sm hover:bg-purple-700 transition-colors"
                        >
                            Send another
                        </button>
                    </div>
                ) : (
                    <div className="bg-white border border-gray-200 rounded-2xl p-8">
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-gray-600 text-sm mb-1">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    placeholder="Your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-full border border-gray-200 bg-gray-50 focus:outline-none focus:border-purple-400 text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-600 text-sm mb-1">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="your@email.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-full border border-gray-200 bg-gray-50 focus:outline-none focus:border-purple-400 text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-600 text-sm mb-1">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    placeholder="Write your message..."
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-purple-400 text-sm resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3 bg-purple-600 text-white rounded-full text-sm font-semibold hover:bg-purple-700 transition-colors"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ContactUs;