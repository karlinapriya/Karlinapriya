import { useParams } from "react-router-dom"
import bikes from "../data/bikes"

function BikeDetails(){

  const {name} = useParams()

  const bike = bikes.find(
    (b)=> b.name === name
  )

  if(!bike){
    return <h2 style={{textAlign:"center"}}>Bike Not Found</h2>
  }

  return(

    <div style={{padding:"30px"}}>

      <h1>{bike.name}</h1>

      <img
        src={bike.image}
        alt={bike.name}
        style={{
          width:"400px",
          borderRadius:"10px"
        }}
      />

      <h2>Price : {bike.price}</h2>

      <h3>Spare Parts</h3>
      <ul>
        {bike.spareParts.map((part,index)=>(
          <li key={index}>{part}</li>
        ))}
      </ul>

      <h3>Gear</h3>
      <ul>
        {bike.gear.map((g,index)=>(
          <li key={index}>{g}</li>
        ))}
      </ul>

      <h3>Accessories</h3>
      <ul>
        {bike.accessories.map((a,index)=>(
          <li key={index}>{a}</li>
        ))}
      </ul>

    </div>

  )
}

export default BikeDetails