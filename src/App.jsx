import './App.css'
import Navbar from "./components/Navbar.jsx";
import { motion } from "motion/react"
import InvoiceGenerator from "./components/InvoiceGenerator.jsx";
import Footer from "./components/Footer.jsx";
import ContactUs from "./components/ContactUs.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./components/About.jsx";

const Home = () => {
    const handleScroll = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };
    return (
        <div className="min-h-screen w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <motion.div
                    initial={{opacity:0 ,x:-100 }} animate={{opacity:1, x:0}}
                    transition={{duration:1 ,delay:1, ease:"easeInOut"}}
                    className="px-6 py-12 md:px-16 md:py-24 md:text-left text-center">
                    <h1 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-purple-700 leading-tight">
                        Create Professional Invoices in Seconds
                    </h1>
                    <p className="text-gray-500 mt-4 w-full max-w-xl">
                        Create, customize, and download professional invoices in seconds.
                        Perfect for freelancers and small businesses.
                    </p>
                    <div className="flex justify-start md:justify-end mt-6">
                        <button onClick={()=> handleScroll("invoiceGenerator")} className="px-5 py-2.5 text-white bg-purple-600 rounded-md hover:bg-purple-700 transition-all duration-200">
                            Create Invoice
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{opacity:0 ,x:100 }} animate={{opacity:1, x:0}}
                    transition={{duration:1 ,delay:1, ease:"easeInOut"}}
                    className="flex justify-center md:justify-end px-6">
                    <img
                        className="w-full max-w-md md:max-w-lg"
                        src="/invoiceImg.webp"
                        alt="invoiceImg"
                    />
                </motion.div>
            </div>
            <InvoiceGenerator/>
        </div>
    )
}

function App() {
    return (
        <BrowserRouter>
            <div className="min-h-screen w-full flex flex-col">
                <Navbar/>
                <div className="flex-1">
                    <Routes>
                        <Route path="/" element={<Home/>}/>
                        <Route path="/contact" element={<ContactUs/>}/>
                        <Route path="/about" element={<About/>}/>
                    </Routes>
                </div>
                <Footer/>
            </div>
        </BrowserRouter>
    )
}

export default App;