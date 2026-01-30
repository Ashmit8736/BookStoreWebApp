import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { useForm } from "react-hook-form";

const Contact = () => {
  const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm()
      const onSubmit = (data) => console.log(data)
  return (
    <>
      <Navbar />
      <div className="mt-20 bg-cover bg-center h-screen" >
        <div className=" h-full flex items-center justify-center">
          <div className="w-full px-8 py-12">
            {/* Centered Header and Paragraph */}
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-pink-500 mb-4">Contact Us</h2>
              <p className="text-lg mr-[250px] ml-[250px]">Whether you have a question about our books, need help with an order, or just want to share your thoughts,
                 we’re here for you! Our team is dedicated to providing you with the best customer service experience.</p>
            </div>

            {/* Flex Layout for Left and Right */}
            <div className="md:flex justify-between space-y-12 md:space-y-0">
              {/* Left Column - Contact Info */}
              <div className=" w-full md:w-2/3 space-y-6 ml-[270px] mt-[80px]">
                <div className=''>
                  <h3 className="font-bold text-xl text-pink-500 ">Address</h3>
                  <p>NRI City C-544 Near Pari chowk Metro Station <br />
                  Greater Noida Gautam Budha Nagar <br /> Pin code :
                  <span> 201310</span>
                  <br />Uttar Pradesh India</p>
                </div>
                <div>
                  <h3 className="font-bold text-xl text-pink-500">Phone</h3>
                  <p>+91 8736971973</p>
                  <p>+91 7897525157</p>
                </div>
                <div>
                  <h3 className="font-bold text-xl text-pink-500">Email</h3>
                  <p>ashmit8736@gmail.com</p>
                  <p>ashmit.22gcebit@galgotiacollege.edu</p>
                </div>
              </div>

              {/* Right Column - Contact Form (Now 33% width) */}
              <div className="w-full md:w-1/3 bg-white p-6 rounded-md shadow-lg mr-[250px]">
                <h3 className="text-2xl font-semibold mb-6 text-center text-pink-500">Send Message</h3>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="mb-4">
                    <label className="block text-lg font-medium">Full Name</label>
                    <input type="text" placeholder="Your Full Name" className="w-full p-3 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    {...register("text", { required: true })} />
                    <br />
                    {errors.text  && <span className='text-sm text-red-500'>This field is required</span>}
                  </div>

                  <div className="mb-4">
                    <label className="block text-lg font-medium">Email</label>
                    <input type="email" placeholder="Your Email" className="w-full p-3 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    {...register("email", { required: true })} />
                    <br />
                  {errors.email && <span className='text-sm text-red-500'>This field is required</span>}
                  </div>

                  <div className="mb-4">
                    <label className="block text-lg font-medium">Message</label>
                    <textarea  placeholder="Type your message..." className="w-full p-3 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    {...register("message", { required: true, minLength: 10 })}/>
                    <br />
  {errors.message && errors.message.type === 'required' && (
    <span className='text-sm text-red-500'>This field is required</span>
  )}
  {errors.message && errors.message.type === 'minLength' && (
    <span className='text-sm text-red-500'>Message must be at least 10 characters long</span>
  )}
                  </div>

                  <button type="submit" className="w-full py-3 mt-4 bg-pink-500 text-white text-lg font-semibold rounded-md hover:bg-pink-700 focus:outline-none">
                    Send
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
