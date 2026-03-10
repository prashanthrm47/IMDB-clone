import React, { useEffect, useState } from "react";

function Banner({ movies }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (movies.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % movies.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [movies]);

  if (movies.length === 0) return null;

  const movie = movies[index];

  return (
    <div
       className="h-[20vh] md:h-[75vh] bg-cover bg-center bg-no-repeat flex items-end"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original/${movie.backdrop_path})`
      }}
    >
      <div className="text-white text-xl bg-gray-900/15 p-2 w-full text-center">
        {movie.original_title}
      </div>
    </div>
  );
}

export default Banner;