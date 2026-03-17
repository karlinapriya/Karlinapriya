// import bikes from "../data/bikes"

// function SpareParts(){

// let allParts = []

// bikes.forEach((bike)=>{
// allParts = [...allParts,...bike.spareParts]
// })

// return(

// <div style={{padding:"20px"}}>

// <h2>All Spare Parts</h2>

// <ul>

// {allParts.map((part,index)=>(
// <li key={index}>{part}</li>
// ))}

// </ul>

// </div>

// )

// }

// export default SpareParts;
// // import bikes from "../data/bikes";

// // function SpareParts(){

// //   return(

// //     <div style={{padding:"20px"}}>

// //       <h2>All Spare Parts</h2>

// //       {bikes.map((bike,index)=>(
// //         <div key={index}>

// //           <h3>{bike.name}</h3>

// //           <ul>
// //             {bike.spareParts.map((part,i)=>(
// //               <li key={i}>{part}</li>
// //             ))}
// //           </ul>

// //         </div>
// //       ))}

// //     </div>

// //   )
// // }

// // export default SpareParts;
import bikes from "../data/bikes";

function SpareParts(){

  return(

    <div style={{padding:"30px"}}>

      <h1 style={{textAlign:"center"}}>All Spare Parts</h1>

      {bikes.map((bike,index)=>(

        <div key={index} style={{
          border:"1px solid #ccc",
          padding:"15px",
          margin:"20px",
          borderRadius:"8px",
          background:"white"
        }}>

          <h2>{bike.name}</h2>

          <ul>
            {bike.spareParts.map((part,i)=>(
              <li key={i}>{part}</li>
            ))}
          </ul>

        </div>

      ))}

    </div>

  )

}

export default SpareParts;      