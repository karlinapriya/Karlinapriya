// function BikeCard({bike}){

//   return(

//     <div style={{
//       border:"1px solid #ddd",
//       borderRadius:"10px",
//       padding:"15px",
//       width:"250px",
//       textAlign:"center",
//       background:"white",
//       boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
//     }}>

//       <img
//         src={bike.image}
//         alt={bike.name}
//         style={{
//           width:"100%",
//           height:"150px",
//           objectFit:"cover",
//           borderRadius:"8px"
//         }}
//       />

//       <h3>{bike.name}</h3>

//       <p><b>{bike.price}</b></p>

//     </div>

//   )

// }

// export default BikeCard
import { useNavigate } from "react-router-dom"

function BikeCard({bike}){

  const navigate = useNavigate()

  const openDetails = ()=>{
    navigate(`/bike/${bike.name}`)
  }

  return(

    <div
      onClick={openDetails}
      style={{
        border:"1px solid #ddd",
        borderRadius:"10px",
        padding:"15px",
        width:"250px",
        textAlign:"center",
        background:"white",
        cursor:"pointer"
      }}
    >

      <img
        src={bike.image}
        alt={bike.name}
        style={{
          width:"100%",
          height:"150px",
          objectFit:"cover",
          borderRadius:"8px"
        }}
      />

      <h3>{bike.name}</h3>
      <p>{bike.price}</p>

    </div>

  )
}

export default BikeCard