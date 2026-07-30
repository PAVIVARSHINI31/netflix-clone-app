import React from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'
import { useRef,useEffect,useState} from 'react'

const TitleCard = ({title,category}) => {

  const cardsRef=useRef();

  const[apiData,setApiData]=useState([]);
  
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNmMwMDM2NWEzOWZhNDIwYjg4MzA0ZWYzYTkxMzlmZiIsIm5iZiI6MTc4MzQwMjAzOC4wMDEsInN1YiI6IjZhNGM4ZTM1OThmZjE0ZjRkMThlZmIwMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.wV78U4p2GVpwvsLoIXzchVVGTcPeXGAFvYApXOWzO6I'
  }
};



const handleWheel=(event)=>{
   event.preventDefault();
   cardsRef.current.scrollLeft +=event.deltaY;
}
useEffect(()=>{

fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));
  cardsRef.current.addEventListener('wheel',handleWheel);

},[])
  return (
    <div className='titlecards'>
      <h2>{title?title:"Popular On Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card,index)=>
        {
          return <Link to={`/player/${card.id}`} className='card' key={index}>
            <img src={'https://image.tmdb.org/t/p/w500'+card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        }

        )}
      </div>
    </div>
  )
}

export default TitleCard