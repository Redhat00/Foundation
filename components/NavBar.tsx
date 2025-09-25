import Image from "next/image"
import Link from "next/link"
import { AiOutlineMenu } from "react-icons/ai";
const NavBar = () => {
    return (
        <div className="h-20 w-full top-0 flex items-center justify-between">
            <div className="flex space-x-2 md:space-x-4 items-center">
                <div className="hidden md:flex items-center justify-center relative w-10 h-10  border-2 border-[#2378F5] rounded-lg cursor-pointer">
                    <Image alt="logo" src="/logo.svg" width={16} height={16} className="object-contain"/>
                </div>
                <span className="md:text-lg lg:text-2xl font-semibold text-[#284A89]">OLA-OWOKOYA FOUNDATION</span>
            </div>
            <div className="hidden min-md:flex lg:w-[50%] lg:justify-between space-x-8  px-2 items-center">
                <Link href="/" className="font-semibold cursor-pointer">Home</Link>
                <Link href="/about" className="font-semibold cursor-pointer">About Us</Link>
                <Link href="/scholarship" className=" font-semibold cursor-pointer">Scholarship</Link>
                <Link href="/empowerment-programs" className=" font-semibold cursor-pointer">Empowerment Programs</Link>
            </div>
            <div className="md:hidden"><AiOutlineMenu /></div>
        </div>
    )
}

export default NavBar