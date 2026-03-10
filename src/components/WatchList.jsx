import React, { useEffect, useState } from "react";
import Genreid from '../utility/Genreid' ;


function WatchList({watchlist,setWatchlist,handleremovefromwatchlist}) {

const[search,setSearch]=useState("")
const[genreList,setGenreList]=useState(["All Genre"])
const[currGenre,setCurrGenre]=useState("All Genre")

let handlesearch=(e)=>{
setSearch(e.target.value)
}

let sortIncreasing=()=>{
  let sortedIncrease=[...watchlist].sort((movieA,movieB)=>{
    return movieA.vote_average - movieB.vote_average
    })
    setWatchlist(sortedIncrease)
}

let sortDecreasing=()=>{
  let sortedDecrease=[...watchlist].sort((movieA,movieB)=>{
    return movieB.vote_average - movieA.vote_average
    })
    setWatchlist(sortedDecrease)
}

let popularityIncreasing=()=>{
  let sortedIncrease=[...watchlist].sort((movieA,movieB)=>{
    return movieA.popularity - movieB.popularity
    })
    setWatchlist(sortedIncrease)
}

let popularityDecreasing=()=>{
  let sortedDecrease=[...watchlist].sort((movieA,movieB)=>{
    return movieB.popularity - movieA.popularity
    })
    setWatchlist(sortedDecrease)
}

useEffect(()=>{
  let temp=watchlist.map((movieobj)=>{
    return Genreid[movieobj.genre_ids[0]]
  })
  temp=new Set(temp);
  setGenreList(['All Genre',...temp])
},[watchlist])

let handlefilter=(genre)=>{
  setCurrGenre(genre)
}

  return (
    <>
    <div className="flex justify-center flex-wrap m-4">
      {genreList.map((genre)=>{
          return <div onClick={()=>{handlefilter(genre)}} className={currGenre==genre?"bg-blue-400 text-white p-1 h-[2rem] w-[6rem] font-bold text-center rounded-xl mx-2":"bg-gray-400/50 text-white p-1 h-[2rem] w-[6rem] font-bold text-center rounded-xl mx-2"}>{genre}</div>
      })}
      
       
    </div>

    <div className="flex justify-center my-4 " >
     <input onChange={handlesearch} value={search} type="text" className=" bg-gray-200 h-[2.5rem] overflow-hidden rounded w-[14rem] outline-none" placeholder="Search Movies"/>
    </div>

    <div className="border border-gray-200 m-8">
      <table className="text-gray-500 w-full text-center">
        <thead className="border-b-1 border-gray-200">
          <tr>
            <th className="text-left pl-50">Name</th>
            <th >
              <div className="flex justify-center">
              <div onClick={sortIncreasing} className="p-2"><i class="fa-solid fa-arrow-up"></i></div>
              <div className="p-2">Ratings</div>
              <div onClick={sortDecreasing} className=" p-2"><i class="fa-solid fa-arrow-down"></i></div>
              </div>
            </th>

            <th> 
              <div className="flex justify-center">
              <div onClick={popularityIncreasing} className=" p-2"><i class="fa-solid fa-arrow-up"></i></div>
              <div className="p-2">Popularity</div>
              <div onClick={popularityDecreasing} className="p-2"><i class="fa-solid fa-arrow-down"></i></div>
              </div>
            </th>
            <th>Genre</th>
          </tr>
        </thead>

        <tbody>
          {watchlist.filter((movieobj)=>{
            if(currGenre=="All Genre"){
                return true;
            }
            else{
              return Genreid[movieobj.genre_ids[0]]==currGenre;
            }  

          })
          .filter((movieobj)=>{
            return movieobj.title.toLowerCase().includes(search.toLocaleLowerCase())

          }).map((movieobj)=>{
            return <tr className="border-b-1 border-gray-200">
            <td className="px-2 py-2 flex items-center">
              <img className='h-[4.5rem] w-[9rem]' src={`https://image.tmdb.org/t/p/original/${movieobj.poster_path}`}/>
              <div className="mx-10">{movieobj.title}</div>
              </td>
            <td>{movieobj.vote_average}</td>
            <td>{movieobj.popularity}</td>
            <td>{Genreid[movieobj.genre_ids[0]]}</td>
            <td onClick={()=>{handleremovefromwatchlist(movieobj)}} className="text-red-700">Delete</td>
          </tr>
          
          })
          
          }

        </tbody>
      
      </table>
    </div>
    </>
  );
}

export default WatchList;