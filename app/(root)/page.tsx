import Image from "next/image"
import NavBar from "@/components/NavBar"
import ImageCarousel from "@/components/ImageCarousel"
import Footer from "@/components/Footer"

const HomePage = () => {
    return (
        <div className="h-full w-full px-4 md:px-6 lg:px-12 scroll-smooth bg-white overflow-y">
            <NavBar/>
            <div className="hidden md:flex h-auto  pt-4 md:pt-8 flex-col space-y-4">
                <span className="text-3xl md:text-6xl font-bold tracking-wide justify-center text-center ">Empowering Lives,</span>
                <span className ="text-3xl md:text-6xl font-bold tracking-wide justify-center text-center">Inspiring Hope.</span>
                <span className="hidden md:block text-base justify-center text-center leading-7 font-semibold py-4">Transforming lives by providing educational opportunities for <br/> students and empowering programs for traders in our community.</span>
                <div className="flex flex-row items-center justify-center space-x-8 py-4">
                    <button className="bg-[#527FFF] text-white  p-2 md:py-4 md:px-12 rounded-lg cursor-pointer ">Apply Now</button>
                    <button className="bg-transparent border border-gray-400 py-2 px-4 md:py-4 md:px-12 rounded-lg cursor-pointer ">Learn More</button> 
                </div>
                <ImageCarousel/>
            </div>
            <div className="md:hidden h-auto w-full flex flex-col items-center space-y-2 ">
                <span className="text-3xl text-center font-semibold ">Empowering Dreams</span>
                <span className="text-3xl text-center font-semibold ">Through Education</span>
                <p className="leading-6 text-center text-pretty py-4">The Olaowokoya Fondation provides scholarships and empowerment programs to help students and individuals achieve their educational and career goals</p>
                <button className="rounded-lg px-4 py-2 bg-[#527FFF]">Apply Now</button>
                <button className="rounded-lg px-4 py-2 border border-gray-400">Learn More</button>
                <ImageCarousel/>
            </div>

            <div className="h-auto py-6 md:py-6 lg:py-12 flex items-center justify-between ">
                <div className="flex flex-col items-center justify-center">
                    <span className="md:text-3xl text-[#527FFF] font-bold">500+</span>
                    <span className="text-xs md:text-base text-center">Student Supported</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <span className="md:text-3xl text-[#527FFF] font-bold">200+</span>
                    <span className="text-xs md:text-base text-center">Traders Empowered</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <span className="md:text-3xl text-[#527FFF] font-bold">&#8358;50M+</span>
                    <span className="text-xs md:text-base text-center">Scholarship Awarded</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <span className="md:text-3xl text-[#527FFF] font-bold">5+</span>
                    <span className="text-xs md:text-base text-center">Years of Impact</span>
                </div> 
            </div>

            <div className="h-auto flex flex-col text-center justify-center items-center py-4 md:py-8">
                <div className="w-content space-y-2 md:space-y-4">
                    <h2 className="text-2xl md:text-3xl text-[#527FFF] font-bold tracking-wide " > 
                        About Ola-Owokoya Foundation
                    </h2>
                    <p className="tracking-wide text-sm md:text-base md:line-clamp-6">Dedicated to creating lasting through the education and economic empowerment </p>
                </div>
            </div>

            <div className="h-auto py-12 flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-1/2 h-auto flex-1 flex flex-col gap-8">
                    <div className="flex flex-col gap-4">
                        <span className="text-lg md:text-2xl text-[#527FFF] font-semibold">Our Mission</span>
                        <p className="text-pretty tracking-wide">The Olaowokoya Foundation was established with a singular vision: to break the cycle of poverty by providing access to quality education and economic opportunities. We believe that every deserving student should have the chance to pursue their dreams, and every hardworking trader should have the tools to grow their business.</p>
                    </div>
                    
                    <div className="flex flex-col gap-4">
                        <span className="text-lg md:text-2xl text-[#527FFF] font-semibold">Our Story</span>
                        <p className="text-pretty trackind-wide">Founded in 2024 by the Ola Owokoya , our foundation has grown from a small community initiative to a recognized force for change. What started with supporting 10 students has now impacted over 500 lives through comprehensive scholarship programs and trader empowerment initiatives.</p>
                    </div>

                     <div className="flex flex-col gap-4">
                        <span className="text-lg md:text-2xl text-[#527FFF] font-semibold">Our Story</span>
                        <p className="text-pretty trackind-wide">Founded in 2024 by the Ola Owokoya , our foundation has grown from a small community initiative to a recognized force for change. What started with supporting 10 students has now impacted over 500 lives through comprehensive scholarship programs and trader empowerment initiatives.</p>
                    </div>
                </div>
                <div className=" hidden md:flex relative w-1/2  rounded-lg bg-yellow-300 ">
                    <Image src="/people.jpg" alt="Community Event" fill className=" obejct-cointain w-[565px] h-[614px] 0bject-fill rounded-lg"/>
                </div>
                <div className="flex md:hidden items-center justify-center relative w-full rounded-lg">
                    <Image src="/people.jpg" alt="community Event" width={565} height={614} className="object-contain rounded-lg"/>
                </div>
            </div>
   
            <div className="flex py-16 bg-gray-50 space-y-6">
                <div className="flex flex-col space-y-8 max-w-7xl mx-auto px-4">
                    <h2 className="text-2xl md:text-3xl text-[#527FFF] font-semibold text-center">Scholarship Programs</h2>
                    <p className="text-sm text-center">comprehensive financial support for deserving students at all levels of education </p>

                    <div className=" flex flex-col md:flex-row py-8 gap-8  ">
                        <div className="flex flex-col items-center justify-center space-y-6 bg-white py-4 rounded-2xl shadow-md">
                            <div className="relative flex h-10 w-10 bg-[#527FFF] rounded-full items-center justify-center">
                                <Image src="/Vector1.svg" alt="vector1" width={6} height={6} className="w-4 h-4"/>
                            </div>
                            <span className="text-base text-center text-[#527FFF]">Secondary School Scholarship</span>
                            <span className="text-center text-pretty px-4">Tuition coverage for students in JSS1-SS3 based on acedemic performance.</span>
                        </div>

                        <div className="flex flex-col items-center justify-center space-y-6 bg-white py-4 rounded-2xl shadow-md">
                            <div className="relative flex h-10 w-10 bg-[#527FFF] rounded-full items-center justify-center">
                                <Image src="/Vector2.svg" alt="vector2" width={10} height={10} className="w-4 h-4 object-contain items-center  "/>
                            </div>
                            <span className="text-base text-center text-[#527FFF]">University Scholarship</span>
                            <span className="px-4 text-center text-pretty">Undergraduate and postgraduate support for students pursuing higher education.</span>
                        </div>

                        <div className="flex flex-col items-center justify-center space-y-6 bg-white py-4 rounded-2xl shadow-md">
                            <div className="relative w-10 h-10 bg-[#527FFF] rounded-full flex items-center justify-center">
                                <Image src="/Vector3.svg" alt="vector3" width={6} height={6} className="w-4 h-4 object-contain items-center"/>
                            </div>
                            <span className="text-base text-center text-[#527FFF]">Vocational Training Support</span>
                            <span className="px-4 text-center text-pretty">Skill develpment program for technical and vocational education</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex py-16 space-y-6">
                <div className="flex flex-col mx-auto space-y-8 px-4">
                    <h2 className="text-2xl md:text-3xl text-center text-[#527FFF] font-semibold">Empowerment Programs</h2>
                    <p className="text-sm text-center">comprehensive support for market traders to grow their businesses sustainably</p>
                    <div className="flex flex-col md:flex-row gap-8">
                        <div className="flex flex-col items-center justify-center space-y-6 bg-gray-50 py-4 rounded-2xl shadow-md">
                            <div className="relative flex w-10 h-10 bg-[#527FFF] rounded-full items-center justify-center">
                                <Image src="/Vector4.svg" alt="vector4" width={6} height={6} className="object-contain w-4 h-4 "/>
                            </div>
                            <span className="text-base text-center text-[#527FFF]">Micro-Finance Support</span>
                            <span className="px-4 text-center text-pretty">Intrest free loans and grants for business expansion</span>
                        </div>

                        <div className="flex flex-col items-center justify-center space-y-6 bg-gray-50 py-4 rounded-2xl shadow-md">
                            <div className="flex relative w-10 h-10 bg-blue-600 rounded-full items-center justify-center">
                                <Image src="/Vector3.svg" alt="image5" width={6} height={6} className="object-contain w-4 h-4 "/>
                            </div>
                            <span className="text-base text-center text-[#527FFF]">Business Training</span>
                            <span className="px-4 text-center text-pretty">Comprehensive business management and growth stategies</span>
                        </div>

                        <div className="flex flex-col items-center justify-center space-y-6 bg-gray-50 py-4 rounded-2xl shadow-md">
                            <div className="relative flex w-10 h-10 bg-[#527FFF] rounded-full items-center justify-center">
                                <Image src="/Vector6.svg" alt="image6" width={16} height={16} className="object-contain"/>
                            </div>
                            <span className="text-base text-center text-[#527FFF]">Market Infastructure</span>
                            <span className="px-4 text-center text-pretty">Imporvement of trading environment and facilitites
                            </span>
                        </div>
                    </div>
                </div> 
            </div>

            {/* <div className="flex items-center justify-center py-16">
                <div className="flex flex-col space-y-8 px-4 w-full">
                    <h2 className="text-2xl md:text-3xl text-center text-[#527FFF] font-semibold">Application Process</h2>
                    <p className="text-sm text-center">Follow this simple steps to apply for our scholarship and empowermrnt programs</p>
                    <div className="relative w-full  flex flex-col md:flex-row py-8 gap-8">
                        <div className="top-1/2 left-0 h-[2px] absolute w-full border-1 border-gray-200 "/>
                        <div className="flex fle">

                        </div>
                    </div>
                </div>
            </div> */}

            <div className="w-full py-16 flex flex-col items-center">
                <h2 className="text-2xl md:text-3xl text-center text-[#527FFF] font-semibold">Application Process</h2>
                <p className="text-sm text-center mt-3">Follow these simple steps to apply for our scholarship and empowerment programs</p>

                    {/* Steps */}
                <div className="relative w-full py-12 flex flex-col md:flex-row md:justify-between md:px-12 md:space-x-8">
                    
                    <div className="absolute  left-12 right-12 hidden md:block h-[2px] bg-gray-200 mt-5" />

                    {/* Step 1 */}
                    <div className="relative z-10 flex flex-col items-center text-center mb-12 md:mb-0">
                        <div className="w-10 h-10 rounded-full bg-[#527FFF] flex items-center justify-center text-white font-semibold z-10">1</div>
                        <p className="mt-4 text-sm">Fill Application</p>
                        <p className="text-center">Fill out the online application process with accurate information </p>
    
                    </div>

                    {/* Step 2 */}
                    <div className="relative z-10 flex flex-col items-center text-center mb-12 md:mb-0">
                        <div className="w-10 h-10 rounded-full bg-[#527FFF] flex items-center justify-center text-white font-semibold z-10">2</div>
                        <p className="mt-4 text-sm">Submit Documents</p>
                        <p className="text-center">Upload all required documents to support your application</p>

                    </div>

                    {/* Step 3 */}
                    <div className="relative z-10 flex flex-col items-center text-center mb-12 md:mb-0">
                        <div className="w-10 h-10 rounded-full bg-[#527FFF] flex items-center justify-center text-white font-semibold z-10"> 3</div>
                        <p className="mt-4 text-sm">Review</p>
                        <p className="text-center">Shortlisted candidates will be invited for an interiew</p>
                    </div>

                        {/* Step 4 */}
                    <div className="relative z-10 flex flex-col items-center text-center">
                        <div className="w-10 h-10 rounded-full bg-[#527FFF] flex items-center justify-center text-white font-semibold z-10"> 4</div>
                        <p className="mt-4 text-sm">Approval</p>
                        <p className="text-center"> Successful applicants will be notified of the outcome</p>
                    </div>
                </div>

                <button className="mx-auto px-4 py-4 text-white bg-[#527FFF] rounded-lg font-semibold">Start Application</button>
            </div>

            <div className="w-full flex flex-col py-16 space-y-6 md:px-8">
                <span className="mx-auto text-2xl md:text-3xl text-[#527FFF] font-bold tracking-wide">Success Stories</span>
                <p className="text-center text-sm"> Real stories of transformation and impact</p>
                <div className="flex flex-col md:flex-row gap-8 w-full ">
                    <div className="flex flex-col md:w-1/3 p-2 md:p-4  bg-gray-100 rounded-2xl space-y-6">
                        <Image src="/left.jpg" alt="community" width={363} height={252} className="object-contain rounded-lg"/>
                        <span className="text-lg md:text-2xl text-[#527FFF]">Amaka&apos;s Journey</span>
                        <p className="text-pretty"> From struggling secondary school student to medical doctor, thanks to our schorlaship. Now giving back by mentoring other students.</p>
                        <hr className="border-gray-300 broder-2"/>
                        <span className="text-xs md:text-sm">Impact: First graduate in her family, now supports three siblings&apos; education</span>
                    </div>
                    
                    <div className="flex flex-col md:w-1/3 p-2 md:p-4  bg-gray-100 rounded-2xl space-y-6">
                        <Image src="/left.jpg" alt="community" width={363} height={252} className="object-contain rounded-lg"/>
                        <span className="text-lg md:text-2xl text-[#527FFF]">Amaka&apos;s Journey</span>
                        <p className="text-pretty"> From struggling secondary school student to medical doctor, thanks to our schorlaship. Now giving back by mentoring other students.</p>
                        <hr className="border-gray-300 broder-2"/>
                        <span className="text-xs md:text-sm">Impact: First graduate in her family, now supports three siblings&apos; education</span>
                    </div>

                    <div className="flex flex-col md:w-1/3 p-2 md:p-4  bg-gray-100 rounded-2xl space-y-6">
                        <Image src="/left.jpg" alt="community" width={363} height={252} className="object-contain rounded-lg"/>
                        <span className="text-lg md:text-2xl text-[#527FFF]">Amaka&apos;s Journey</span>
                        <p className="text-pretty"> From struggling secondary school student to medical doctor, thanks to our schorlaship. Now giving back by mentoring other students.</p>
                        <hr className="border-gray-300 broder-2"/>
                        <span className="text-xs md:text-sm">Impact: First graduate in her family, now supports three siblings&apos; education</span>
                    </div>
                </div>
            </div>
            
            <div className="flex flex-col w-full py-16 space-y-6 ">
                <span className="mx-auto  text-2xl md:text-3xl tracking-wider text-center text-[#527FFF] font-bold">Get In Touch</span>
                <p className="text-center fonr-semibold">We are here to help and answer you questions</p>
                <div className="flex flex-col md:flex-row mt-8 space-y-8">
                    <div className="flex flex-col md:w-1/2 w-full gap-y-4">
                        <div className="flex gap-4  md:px-4">
                            <div className="relative w-12 h-12 rounded-full flex items-center justify-center bg-[#527FFF]">
                                <Image src="Target.svg" alt="Target" width={25} height={25} className="object-contain"/>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-semibold text-[#527FFF]">Address</span>
                                <span className="text-sm">123 olaowokoya Street, Ikeja, Lagos</span>
                            </div>
                        </div>
                        <div className="flex gap-4 md:px-4">
                            <div className="relative w-12 h-12 rounded-full flex items-center justify-center bg-[#527FFF]">
                                <Image src="phone.svg" alt="Target" width={25} height={25} className="object-contain"/>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-semibold text-[#527FFF]">Phone</span>
                                <span className="text-sm">+2341234567890</span>
                            </div>
                        </div>
                        <div className="flex gap-4 md:px-4">
                            <div className="relative w-12 h-12 rounded-full flex items-center justify-center bg-[#527FFF] mt-2">
                                <Image src="Envelope.svg" alt="Target" width={25} height={25} className="object-contain"/>
                            </div>
                            <div className="flex flex-col ">
                                <span className="font-semibold text-[#527FFF]">Envelope</span>
                                <span className="text-sm ">info@olaowoyokafoundation.org</span>
                                <span className="text-sm ">applications@olaowoyokafoundation.org</span>
                            </div>
                        </div>

                    </div>
                    <form className="gap-4 w-full md:w-1/2 md:pl-24 md:pr-8">
                        <div className="flex flex-col space-y-6">
                            <div className="flex flex-col space-y-2">
                                <span className="text-[#527FFF] font-semibold ">Full Name*</span>
                                <input type="text" className="w-full h-10 border rounded-lg p-2 outline-none"/>
                            </div>
                            <div className="flex flex-col space-y-2">
                                <span className="text-[#527FFF] font-semibold">Email Address*</span>
                                <input type="email" className="w-full h-10 border rounded p-2 outline-none"/>
                            </div>
                            <div className="flex flex-col space-y-2">
                                <span className="text-[#527FFF] font-semibold">Message*</span>
                                <textarea  className="w-full top-0 h-40 border rounded p-2 outline-none overflow-hidden resize-none"/>
                            </div>
                            <button className="w-1/2 py-4 bg-[#527FFF] text-center font-semibold cursor-pointer rounded-lg text-white">Send Message</button>
                        </div>

                    </form>
                </div>
            </div>

            <Footer/>
            
        </div> 
    )
}

export default HomePage