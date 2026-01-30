import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import  list  from '../../public/list.json'
import Cards from './Cards';

const Freebook = () => {
    const filterData = list.filter((data) => data.category === "free");
    var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <>
    <div  className='max-w-screen-2xl container mx-auto md:px-20 px-4 '>
        <div>
            <h1 className='font-semibold text-xl pb-2'>Free Offered Book</h1>
        <p className="text-xl">We believe that everyone should have access 
          to great books, which is why we’re offering you a free book as a special gift! 
          Whether you're an avid reader or just starting your literary journey, 
          this is the perfect opportunity to dive into a new world without spending a dime.</p>
        </div>
    
    <div>
        <Slider {...settings}>
        {filterData.map((item)=>(
          <Cards key={item.id} item={item} />))}

      </Slider>
    </div>
    </div>
    </>
  )
}

export default Freebook