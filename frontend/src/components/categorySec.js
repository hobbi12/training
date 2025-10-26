import { BsArrowLeftCircleFill } from "react-icons/bs";
import { BsArrowRightCircleFill } from "react-icons/bs";
import React, {useState,useEffect,useRef } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { Grid3x3 } from "lucide-react";
function CategorySection(){
  const {name}=useParams();
  const Navigate=useNavigate();
    const [all, setAll] = useState([]);
    const imageContainerRef = useRef(null);
    useEffect(()=>{
        fetch('http://localhost:8000/categories')
          .then(res=>res.json())
          .then((data)=>{
            setAll(data)
            // console.log(all)
        })
      },[]);
    const scrollLeft = (x) => {
        if (x.current) {
          x.current.scrollBy({
            left: -300,
            behavior: "smooth",
          });
        }
      };
      const scrollRight = (x) => {
        if (x.current) {
          x.current.scrollBy({
            left: 300,
            behavior: "smooth",
          });
        }
      };
      const handleCategory=(categoryName)=>{
        Navigate(`/category/${categoryName}`)
      }
    return(
        <>
            <div className="Categories-sec ">
              <div className="flex items-center gap-3 mb-6 px-6">
                <Grid3x3 className="w-7 h-7 text-blue-400" />
                <h3 className="text-white text-3xl md:text-4xl font-bold">Categories</h3>
              </div>
              <div className=" p-2  items-center grid grid-flow-col">
                <button
                  className="flex-shrink-0 p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:bg-purple-600 hover:border-purple-500 transition-all duration-300 transform hover:scale-110 shadow-lg z-10"
                  onClick={() => scrollLeft(imageContainerRef)}
                >
                  <BsArrowLeftCircleFill className="w-10 h-10 md:w-12 md:h-12 text-white" />
                </button>
                <div className="overflow-hidden">
                  <div
                    className="grid grid-flow-col cols-3 overflow-hidden"
                    ref={imageContainerRef}
                    >
                      {/* Render images */}
                      {all.map((elem) => {
                        return <button onClick={()=>handleCategory(elem.categoryName)} className="relative w-56 flex-shrink-0 transition-transform hover:scale-100 ">
                                  <img
                                    className="w-56 h-56 object-cover ease-out duration-300"
                                    src={elem.categoryImage}
                                    alt={``}
                                  />
                                  <div className="blackBack w-56 h-56 bg-black opacity-0 absolute bottom-0 flex justify-center items-center  hover:opacity-70 transition ease-out duration-300">
                                    <h2 className="text-white text-3xl font-extrabold text-center">
                                      {elem.categoryName}
                                    </h2>
                                  </div>
                                </button>
                                })}
                  </div>
                </div>
                <button
                  className="flex-shrink-0 p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:bg-purple-600 hover:border-purple-500 transition-all duration-300 transform hover:scale-110 shadow-lg z-10"
                  onClick={() => scrollRight(imageContainerRef)}
                >
                  <BsArrowRightCircleFill className="w-10 h-10 md:w-12 md:h-12 text-white" />
                </button>
              </div>
            </div>
        </>
    )
}
export default CategorySection