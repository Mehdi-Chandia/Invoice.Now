import React, {useState} from "react"
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { IoIosMenu } from "react-icons/io";
import { RxCrossCircled } from "react-icons/rx";
import {Link} from "react-router-dom";



const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const handleScroll = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
            setIsOpen(false);
        }
    };

    return (
        <>
        <nav className="flex items-center w-full h-24 bg-gray-100 border
        justify-around p-2 md:p-4 border-b border-blue-200 gap-6 shadow-md">
            <h1 className="text-3xl font-bold text-purple-700">
                Invoice.now
            </h1>

            {/*desktop menu*/}

            <ul className="hidden md:flex items-center justify-center gap-8 text-gray-700">
                <Link className="hover:text-blue-600" to={"/"}> <li>Home</li></Link>
                <a onClick={()=> handleScroll("invoiceGenerator")} className=" cursor-pointer hover:text-blue-600"> <li>Create Invoice</li></a>
                <Link className="hover:text-blue-600" to={"/about"}> <li>About</li></Link>
                <Link className="hover:text-blue-600" to={"/contact"}> <li>Contact us</li></Link>
            </ul>
            <div className="flex gap-3">
            <a className=" hover:text-[#8245ec]" href="https://github.com/Mehdi-Chandia" target={"_blank"}>
                <FaGithub  size={24}/>
            </a>
                <a href="https://www.linkedin.com/in/muhammad-mehdi-b08a753bb/" target={"_blank"} className=" hover:text-[#8245ec]">
                    <FaLinkedin size={24}/>
                </a>
            </div>
            <div className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <RxCrossCircled  size={24}/> :  <IoIosMenu  size={24}/>}
            </div>
        </nav>

            {/*mobile menu*/}

            {isOpen &&
                <>
                    <div className="h-50w-full bg-purple-500 m-2 rounded-lg">
                        <ul className=" md:hidden flex flex-col items-center justify-center gap-4 p-4 text-white">
                            <Link onClick={()=> setIsOpen(!isOpen)} className="hover:text-blue-600" to={"/"}> <li>Home</li></Link>
                            <a onClick={()=> handleScroll("invoiceGenerator")} on className="hover:text-blue-600"> <li>Create Invoice</li></a>
                            <Link onClick={()=> setIsOpen(!isOpen)} className="hover:text-blue-600" to={"/about"}> <li>About</li></Link>
                            <Link onClick={()=> setIsOpen(!isOpen)} className="hover:text-blue-600" to={"/contact"}> <li>Contact us</li></Link>
                        </ul>
                    </div>
                </>
            }
        </>
    )
}
export default Navbar