import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [movieName, setMovieName] = useState('avatar')
  const [movies,setMovies] = useState([])
  const Api_key = '2e515c73'

  const getResult = async () =>{
    try {
      const response = await fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=${Api_key}`)
      const data = await response.json()
        setMovies(data)
      
    } catch (error) {
      console.log(error)
    }
    
  }

  useEffect(()=>{
    getResult()
  },[])

  const handleSubmit = (e) =>{
    e.preventDefault()
    getResult()
   
  }

  const handleImageError = (e) =>{
    e.target.src = "/movie2.png"
  }



  

  return (
    <>
    <div className='w-full h-100vh p-2'>
    <nav className='flex items-center space-x-7 '>
      <div>
        <img src="/logo.png" className='w-30 h-30 bg-center' alt="" />
      </div>
      <form onSubmit={handleSubmit} className='flex item-center w-[60%]'>
        <input type="text"
         placeholder='Enter movie name' 
         className=' border-none bg-gray-300 w-full outline-none  p-3 rounded-l-full'
         onChange={(e)=> setMovieName(e.target.value)}
          />
        <button type='submit'><i className="fa-solid fa-magnifying-glass bg-gray-300 px-8 rounded-r-full outline-none hover:bg-gray-600 py-5"></i></button>
      </form>
    </nav>
   
 {movies && movies.Search && movies.Search.length > 0 ? (
  
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {movies.Search.map((e,index) => (
      <div
        key={index}
        className="md:max-w-sm p-6 rounded-xl shadow-xl bg-black border border-zinc-800 
        hover:border-white transition-all duration-300 hover:scale-105 group"
      >
        <div className="relative overflow-hidden rounded-lg mb-6">
          <img
            src={e.Poster}
            alt="Movie Poster"
            onError={handleImageError}
            className="object-cover object-center w-full h-60 transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase bg-white text-black rounded-full mb-3">
            {e.Year}
          </span>

          <h2 className="text-xl font-bold text-white mb-2 group-hover:text-gray-300 transition-colors duration-200">
            {e.Title}
          </h2>
        </div>

        <button className="px-4 py-2 bg-white hover:bg-gray-200 text-black text-sm rounded-lg transition-colors duration-200">
         {e.Type.charAt(0).toUpperCase() + e.Type.slice(1).toLowerCase()}
        </button>
      </div>
    ))}
  </div>

) : (
  <div className="text-center font-semibold text-zinc-800 text-lg py-10">
    No movies found
  </div>
)}


    </div>

    </>
  )
}

export default App
