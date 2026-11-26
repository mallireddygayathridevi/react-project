import Moviecard from "./components/moviecard";
import {useState} from "react";
import "./App.css";
function Home(){
  const[search,setSearch]=useState("");
  const[genre,setGenre]=useState("All");
  const[favourite,setFavourite]=useState([]);
  const[sortorder,setSortorder]=useState("high");  
  const movies=[
    {id:1,title:"Inception" ,genre:"Sci-fi", year:"2010", rating:"8.8" }, 
    {id:2,title:"Interstellar", genre:"Sci-fi" ,year:"2014" ,rating:"8.7" },
    {id:3,title:"Titanic" ,genre:"romance", year:"1997" ,rating:"7.9" },
    {id:4,title:"The Dark knight" ,genre:"Action" ,year:"2008", rating:"9.0" },
    {id:5,title:"Avatar-2",genre:"Sci-Fi", year:"2024" ,rating:"8.9"}
  ]
  const filteredmovies=movies.filter((movie)=>{
    const matchesSearch=movie.title.toLowerCase().includes(search.toLowerCase());
  

  const moviesbygenre= genre==="All" || movie.genre.toLowerCase() === genre.toLowerCase();
  return matchesSearch && moviesbygenre;
  });
  const sortedmovies=[...filteredmovies].sort((a,b)=>{
    if(sortorder === "high"){
      return b.rating-a.rating;
    }else{
      return a.rating-b.rating;
    }
  });
const handlefavourites=(movie)=>{
  setFavourite(prev=>{
    if(prev.some(item=>item.id === movie.id)){
      return prev;
    }
      return [...prev,movie]
    }
  )
};
const removeFavourite=(id)=>{
  setFavourite(prev=>prev.filter(movie=>movie.id!== id));
}


  return(
    
    <div>
      <h2>Movie lsiting App</h2>
      <div className="search-container">
      <input
      type="text"
      placeholder="Enter the movie name"
      value={search}
      onChange={(e)=>setSearch(e.target.value)} />
      <button>Search</button>
      </div>

      {/*gener wise movies*/}
      <div className="genre-container">
      <select
      value={genre}
      onChange={(e)=>setGenre(e.target.value)} 
      >
      <option value="All">All</option>
      <option value="Sci-fi">Scifi</option>
      <option value="Action">Action</option>
      <option value="romance">Romance</option>
      </select>
      </div>
      <select
      value={sortorder}
      onChange={(e)=>setSortorder(e.target.value)} >
      <option value ="All">All</option>
      <option value="high">High to Low</option>
      <option value="low">Low to High</option>
    </select>
      {/*filter moives*/}
      <h2 className="heading1">All Moives</h2>
      <div className="movie-grid">
      
      {filteredmovies.length === 0?(
        <p>No movies are found</p>
      ):(
      sortedmovies.map((movie)=>(
      <Moviecard
      key={movie.id}
      title={movie.title}
      genre={movie.genre}
      year={movie.year}
      rating={movie.rating}
      onfavourite={()=>handlefavourites(movie)}
      
      />
      ))
      )
    }
    
    </div>

      {/*  {movies.map((movie)=>(
        <Moviecard
          key={movie.id}
          title={movie.title}
          genre={movie.genre}
          year={movie.year}
          rating={movie.rating}
          onFavourite={()=>handlefavourites(movie)}
          />
      ))}  */}
      {/* favourite movies */}
      <h2>My Favourites</h2>
      {favourite.map((movie)=>(
        <div key={movie.id} >
          <p>title={movie.title}</p>
          <p>genre={movie.genre}</p>
          <p>year={movie.year}</p>
          <p>rating={movie.rating}</p>
          <button onClick={()=>removeFavourite(movie.id)}>
            Remove from favourites
          </button>
        </div>
      ))}
    </div>
  );
}
export default Home;