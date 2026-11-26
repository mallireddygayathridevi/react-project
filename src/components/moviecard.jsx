import {useState} from "react";

function Moviecard(props){
    const Handlefavourite=()=>{
        props.onfavourite();
    }
    return(
        <div className="movie-card">
            
            <h2>{props.title}</h2>
            <p>Genre:{props.genre}</p>
            <p>Year:{props.year}</p>
            <p>Rating:{props.rating}</p>
            <button onClick={Handlefavourite}>
                Add to Favourites
            </button>
        </div>
    );
}
export default Moviecard;