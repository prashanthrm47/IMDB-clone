import React from "react";

function MovieCard({
  poster_path,
  name,
  movieobj,
  handleaddtowatchList,
  handleremovefromwatchlist,
  watchlist,
}) {
  const addtowatchlist = () => handleaddtowatchList(movieobj);

  function doescontain(movieobj) {
    for (let i = 0; i < watchlist.length; i++) {
      if (watchlist[i].id == movieobj.id) {
        return true;
      }
    }
    return false;
  }

  return (
    <div
      className="relative h-[42vh] w-[130px] flex flex-col justify-end rounded-xl m-1 bg-cover bg-center hover:scale-110 duration-100 hover:cursor-pointer"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original/${poster_path})`,
      }}
    >
      {doescontain(movieobj) ? (
        <div
          onClick={() => handleremovefromwatchlist(movieobj)}
          className="absolute top-2 right-2 text-l bg-gray-900/40 rounded-lg"
        >
          &#10084;
        </div>
      ) : (
        <div
          onClick={addtowatchlist}
          className="absolute top-2 right-2 text-l bg-gray-900/40 rounded-lg"
        >
          &#129293;
        </div>
      )}

      <div className="text-white text-l w-full p-2 text-center  bg-gray-900/15 rounded-b-xl ">
        {name}
      </div>
    </div>
  );
}

export default MovieCard;
