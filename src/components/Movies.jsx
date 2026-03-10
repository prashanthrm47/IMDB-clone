import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

import Pagination from "./Pagination";

function Movies({
  handleaddtowatchList,
  handleremovefromwatchlist,
  watchlist,
  movies,
  handleNext,
  handlePrev,
  pageNo
}) {
 

  return (
    <div className="p-3">
      <div className=" m-4 text-center text-xl font-bold">Trending Movies</div>
      <div className=" flex flex-row justify-around flex-wrap">
        {movies.map((movieobj) => {
          return (
            <MovieCard
              poster_path={movieobj.poster_path}
              name={movieobj.original_title}
              movieobj={movieobj}
              handleaddtowatchList={handleaddtowatchList}
              handleremovefromwatchlist={handleremovefromwatchlist}
              watchlist={watchlist}
            />
          );
        })}
      </div>
      <Pagination
        pageNo={pageNo}
        handleNext={handleNext}
        handlePrev={handlePrev}
      />
    </div>
  );
}

export default Movies;
