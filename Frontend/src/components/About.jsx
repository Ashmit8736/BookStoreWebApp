import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import banner from "../../public/Banner.png";

const About = () => {
  return (
    <>
    <Navbar/>
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 
                      flex flex-col-reverse md:flex-row my-10">
    <div className='w-full md:w-1/2 mt-6 md:mt-36 '>
      <div className="space-y-8">
        <h1 className="text-4xl font-bold">
              Books & Beyond: Where Every Story {" "}
              <span className="text-pink-500">Finds a Home!!!</span>
            </h1>

            <p className="text-xl">
              Welcome to <span className="text-green-500">Ashmit Book Store</span> your one-stop destination for all things books! Whether you're an avid reader, 
              a casual book lover, or just exploring, we have something for everyone.
            </p>

            <p className="text-xl">
              Explore our extensive collection of fiction, non-fiction, children's books, educational resources, and more. 
              We are committed to offering high-quality books at competitive prices, ensuring that everyone has access to the joy of reading.
            </p>
      </div>
    </div>
    <div className="w-full md:w-1/2 flex justify-center items-center">
              <img src={banner} alt="Banner" className="w-full max-w-md mt-20" />   
            </div>
            
    </div>
    <div className="carousel rounded-box mx-[120px] my-[10px]  sm:px-8 md:px-16 lg:px-32">

  
  
  
  
  
  
  
</div>

    <Footer/>
    </>
  )
}

export default About