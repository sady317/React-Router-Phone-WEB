import React, { useState } from "react";

function Favourite() {
  const [favouriteList, setFavouriteList] = useState(
    JSON.parse(localStorage.getItem("favouriteListData")) || []
  );

  const removeAll = () => {
    localStorage.removeItem("favouriteListData");
    setFavouriteList([]);
  };

const singleRemoveItem = (slug) => {
  const checkList = favouriteList.filter((item) => item.slug !== slug);

  setFavouriteList(checkList);
  localStorage.setItem("favouriteListData", JSON.stringify(checkList));
};

  if (favouriteList.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-gray-500">
        <p className="text-xl mb-2">❤️ No favourite phones yet</p>
        <p className="text-sm">Add some phones to see them here</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          ❤️ My Favourite Phones
        </h1>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favouriteList.map((phone) => (
            <div
              key={phone.slug}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
            >
              <div className="h-48 flex items-center justify-center bg-gray-50">
                <img
                  src={phone.image}
                  alt={phone.name}
                  className="h-40 object-contain hover:scale-105 transition"
                />
              </div>

              <div className="p-4">
                <h2 className="font-semibold text-lg truncate">
                  {phone.name}
                </h2>
                <p className="text-sm text-gray-500">{phone.brand}</p>

                <p className="text-xs text-gray-400 mt-1">
                  {phone.releaseDate}
                </p>

                <div className="mt-3 text-sm text-gray-600 space-y-1">
                  <p>
                    <span className="font-medium">Display:</span>{" "}
                    {phone.mainFeatures.displaySize}
                  </p>
                  <p>
                    <span className="font-medium">Chipset:</span>{" "}
                    {phone.mainFeatures.chipSet}
                  </p>
                </div>

                <button onClick={()=>singleRemoveItem(phone.slug)} className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition">
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="flex items-end">
            <button
              onClick={removeAll}
              className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
            >
              Remove All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Favourite;
