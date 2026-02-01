import React from 'react'
import Cards from './Cards'
// import  list  from '../../public/list.json'
import axios from 'axios'
import { useEffect,useState } from 'react'
import { Link } from 'react-router-dom'

const Course = () => {
  const [book, setBook] = useState([]);
  useEffect(() => {
    const getbook = async () => {
      try {
       const res = await axios.get('http://localhost:4001/book');
       console.log(res.data);
       setBook(res.data);  
        
      } catch (error) {
        console.log(error);
      }
    };
    getbook();
  }, []);
  return (
    <>
      <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>
        <div className='flex flex-col items-center justify-center text-center mt-20'>
          <h1 className='text-2xl md:text-4xl'>
            Learn, Grow, Succeed: Enroll in Our {" "}
            <span className='text-pink-500'>Comprehensive Courses! :</span>
          </h1>

          <p className='mt-6 max-w-8xl'>
            Welcome to <span className="text-green-500">Ashmit Book Store</span> 's exclusive Book Store Course, designed for anyone passionate about books, whether you’re an aspiring bookseller, a curious reader, or someone looking to dive deeper into the world of literature. This course is perfect for those who wish to explore the dynamic world of bookselling, understand the intricacies of the book industry, and enhance their reading journey.

          </p>
          <Link to="/">
          <button className='mt-6 cursor-pointer bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300'>
            Back
          </button>
          </Link>
        </div>
        <div className='mt-12 grid grid-cols-1 md:grid-cols-4'> 
            {
                book.map((item)=>(
                    <Cards 
                    key={item.id}   

                    item={item}
                    />
                ))
            }
        </div>
      </div>
    </>
  )
}

export default Course
