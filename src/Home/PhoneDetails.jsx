import React from "react";
import toast from "react-hot-toast";
import { useLoaderData } from "react-router";

function PhoneDetails() {
  const { data } = useLoaderData();
  const { name, brand, releaseDate, image, mainFeatures } = data;

  const addDataInFavourite=()=>{
    let arrOfObj=[]
    const getFavouriteList=JSON.parse(localStorage.getItem("favouriteListData"))
    if(!getFavouriteList){
      arrOfObj.push(data)
      localStorage.setItem("favouriteListData",JSON.stringify(arrOfObj))
      toast.success("Succesfully added")
    }
    else{
      const isExit=getFavouriteList.find((list)=>list.slug===data.slug)
      if(isExit){
        toast.error("already added")
      }
      else{
      arrOfObj.push(...getFavouriteList,data)
      localStorage.setItem("favouriteListData",JSON.stringify(arrOfObj))
      toast.success("Succesfully added")
      }

    }
  }

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Body */}
        <div className="grid md:grid-cols-2 gap-10 p-8">
          
          {/* Image Section */}
          <div className="flex justify-center items-center">
            <img
              src={image}
              alt={name}
              className="w-72 hover:scale-105 transition duration-300"
            />
          </div>

          {/* Details */}
          <div>
            <p className="text-gray-500 mb-4">
              📅 Release Date: {releaseDate}
            </p>

            <div className="space-y-3 text-gray-700">
              <p><span className="font-semibold">📱 Display:</span> {mainFeatures.displaySize}</p>
              <p><span className="font-semibold">⚙️ Chipset:</span> {mainFeatures.chipSet}</p>
              <p><span className="font-semibold">💾 Memory:</span> {mainFeatures.memory}</p>
              <p><span className="font-semibold">📦 Storage:</span> {mainFeatures.storage}</p>
            </div>

            {/* Sensors */}
            <div className="mt-6">
              <h2 className="text-lg font-semibold mb-2">🔍 Sensors</h2>
              <div className="flex flex-wrap gap-2">
                {mainFeatures.sensors.map((sensor, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                  >
                    {sensor}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <button onClick={()=>addDataInFavourite()} className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition">
              ❤️ Add to Favourite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PhoneDetails;
