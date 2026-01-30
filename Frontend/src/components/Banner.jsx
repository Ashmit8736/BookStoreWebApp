import React from "react";
import banner from "../../public/Banner.png";

function Banner() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 
                      flex flex-col-reverse md:flex-row my-10">

        {/* LEFT CONTENT */}
        <div className="w-full md:w-1/2 mt-6 md:mt-36">
          <div className="space-y-8">
            <h1 className="text-4xl font-bold">
              Hello, welcomes here to learn something{" "}
              <span className="text-pink-500">new everyday!!!</span>
            </h1>

            <p className="text-xl">
              Explore a world of books at unbeatable prices! From the latest bestsellers to timeless classics,
               we have something for every reader.
               Whether you love fiction, non-fiction, mystery, or romance, dive into your next adventure today!
            </p>

            <input
  type="text"
  placeholder="Search books..."
  className="input w-full border border-black focus:outline-none focus:ring-0"
/>


            <button
  className="btn px-4 py-4"
  style={{ backgroundColor: "#ff1493", color: "black" }} // dark pink hex
>
  Search Here...
</button>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full md:w-1/2 flex justify-center items-center">
          <img src={banner} alt="Banner" className="w-full max-w-md mt-20" />   
        </div>

      </div>
    </>
  );
}

export default Banner;
