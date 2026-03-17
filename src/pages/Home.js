// import { useState } from "react"

// import Navbar from "../components/Navbar"
// import SearchBar from "../components/SearchBar"
// import ResultCard from "../components/ResultCard"
// import bikes from "../data/bikes"

// function Home(){

//   const [result,setResult] = useState(null)

//   const handleSearch = (text)=>{

//     const bike = bikes.find(
//       (b)=> b.name.toLowerCase() === text.toLowerCase()
//     )

//     setResult(bike)
//   }

//   return(

//     <div>

//       <Navbar/>

//       <SearchBar onSearch={handleSearch}/>

//       <ResultCard bike={result}/>

//     </div>

//   )
// }

// export default Home;
// import { useState } from "react";
// import SearchBar from "../components/SearchBar";
// import ResultCard from "../components/ResultCard";
// import bikes from "../data/bikes";

// function Home() {

//   const [result,setResult] = useState(null);

//   const handleSearch = (text) => {

//     const bike = bikes.find(
//       (b) => b.name.toLowerCase() === text.toLowerCase()
//     );

//     setResult(bike);
//   };

//   return (
//     <div>

//       <SearchBar onSearch={handleSearch} />

//       <ResultCard bike={result} />

//     </div>
//   );
// }

// export default Home;

import { useState } from "react"
import SearchBar from "../components/SearchBar"
import ResultCard from "../components/ResultCard"
import BikeCard from "../components/BikeCard"
import bikes from "../data/bikes"

function Home(){

  const [result,setResult] = useState(null)

  const handleSearch = (text)=>{

    const bike = bikes.find(
      (b)=>b.name.toLowerCase() === text.toLowerCase()
    )

    setResult(bike)

  }

  return(

    <div>

      <SearchBar onSearch={handleSearch}/>

      <ResultCard bike={result}/>

      <h2 style={{textAlign:"center",marginTop:"40px"}}>
        All Bikes
      </h2>

      <div style={{
        display:"flex",
        flexWrap:"wrap",
        gap:"20px",
        justifyContent:"center",
        padding:"20px"
      }}>

        {bikes.map((bike,index)=>(
          <BikeCard key={index} bike={bike}/>
        ))}

      </div>

    </div>

  )

}

export default Home