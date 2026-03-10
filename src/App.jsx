import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import Movies from "./components/Movies";
import axios from "axios";
import WatchList from "./components/WatchList";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Banner from "./components/Banner";

function App() {
  const [watchlist, setWatchlist] = useState([]);
  const [movies, setMovies] = useState([]);

 const [pageNo, setPageNo] = useState(1);

  const handlePrev = () => {
    if (pageNo == 1) {
      setPageNo(pageNo);
    } else {
      setPageNo(pageNo - 1);
    }
  };

  const handleNext = () => {
    setPageNo(pageNo + 1);
  };

    useEffect(() => {
      axios
        .get(
          ` https://api.themoviedb.org/3/movie/popular?api_key=c53ccd1137d51976bb5f7e315ca5a863&language=en-US&page=${pageNo};`,
        )
        .then((res) => {
          setMovies(res.data.results);
        });
    }, [pageNo]);

  let handleaddtowatchList = (movieobj) => {
    let newaddtowatchList = [...watchlist, movieobj];
    localStorage.setItem("moviesApp", JSON.stringify(newaddtowatchList));
    setWatchlist(newaddtowatchList);
    console.log(newaddtowatchList);
  };

  let handleremovefromwatchlist = (movieobj) => {
    let fileteredwatchlist = watchlist.filter((movie) => {
      return movie.id != movieobj.id;
    });
    setWatchlist(fileteredwatchlist);
    localStorage.setItem("moviesApp", JSON.stringify(fileteredwatchlist));
    console.log(fileteredwatchlist);
  };

  useEffect(() => {
    let moviesfromlocalstorage = localStorage.getItem("moviesApp");
    if (!moviesfromlocalstorage) {
      return;
    }
    setWatchlist(JSON.parse(moviesfromlocalstorage));
  }, []);

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Banner movies={movies} />
                <Movies
                  handleaddtowatchList={handleaddtowatchList}
                  handleremovefromwatchlist={handleremovefromwatchlist}
                  watchlist={watchlist}
                  movies={movies}
                  handleNext={handleNext}
                  handlePrev={handlePrev}
                  pageNo={pageNo}
                />
              </>
            }
          />
          <Route
            path="/Watchlist"
            element={
              <WatchList
                watchlist={watchlist}
                setWatchlist={setWatchlist}
                handleremovefromwatchlist={handleremovefromwatchlist}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
