// import bikes from "../data/bikes"

// function Gear(){

// let allGear = []

// bikes.forEach((bike)=>{
// allGear = [...allGear,...bike.gear]
// })

// return(

// <div style={{padding:"20px"}}>

// <h2>All Riding Gear</h2>

// <ul>

// {allGear.map((item,index)=>(
// <li key={index}>{item}</li>
// ))}

// </ul>

// </div>

// )

// }

// export default Gear
import bikes from "../data/bikes";

function Gear(){

  return(

    <div style={{padding:"20px"}}>

      <h2>All Gear</h2>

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
            {bike.gear.map((g,i)=>(
              <li key={i}>{g}</li>
            ))}
          </ul>

        </div>
      ))}

    </div>

  )
}

export default Gear;