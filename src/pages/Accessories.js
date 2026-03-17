// import bikes from "../data/bikes"

// function Accessories(){

// let allAccessories = []

// bikes.forEach((bike)=>{
// allAccessories = [...allAccessories,...bike.accessories]
// })

// return(

// <div style={{padding:"20px"}}>

// <h2>All Accessories</h2>

// <ul>

// {allAccessories.map((item,index)=>(
// <li key={index}>{item}</li>
// ))}

// </ul>

// </div>

// )

// }

// export default Accessories
import bikes from "../data/bikes";

function Accessories(){

  return(

    <div style={{padding:"20px"}}>

      <h2>All Accessories</h2>

      {bikes.map((bike,index)=>(
        <div key={index} style={{
          border:"1px solid #ccc",
          padding:"15px",
          margin:"20px",
          borderRadius:"8px",
          background:"white"
        }}>

          <h3>{bike.name}</h3>

          <ul>
            {bike.accessories.map((a,i)=>(
              <li key={i}>{a}</li>
            ))}
          </ul>

        </div>
      ))}

    </div>

  )
}

export default Accessories;