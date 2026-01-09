import { useState } from "react";

function Options({id,name,image,info,price,removeTour}){
    const [readMore,setReadMore]=useState(false);
let description=(readMore? info: info.substring(0,200)+"...");
    return(
        <div className="shadow-xl m-5 p-5 rounded-lg w-80 hover:scale-105 transition-all duration-300">

            <div >
                <img className="h-60 w-100 object-cover rounded-sm" src={image} alt={name} />
            </div>


            <div className="details">

                <div className="name">
                    <h1 className="text-xl font-bold text-blue-500">{name}</h1>
                </div>
                <div className="price">
                    <p className="text-lg font-semibold text-green-500">{price}</p>
                </div>
                <div className="info font-semibold">
                    <p>{description}
                     <span className="text-blue-500 cursor-pointer" onClick={()=>{setReadMore(!readMore)}}>
                        {readMore?"Show Less":"Read More"}
                    </span>
                     </p>
                </div>
                

            </div>

            <div className="flex justify-center items-center m-5 border-2 border-gray p-2 hover:bg-red-500 hover:text-white rounded-lg hover:cursor-pointer hover:scale-105 transition-all duration-300">

            <button onClick={()=>{removeTour(id)}}>
                Not Intrested
            </button>
            </div>

        </div>
    );
}
export default Options;