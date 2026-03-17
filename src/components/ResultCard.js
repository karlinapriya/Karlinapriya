// function ResultCard({bike}){

//   if(!bike){
//     return <h3 style={{textAlign:"center"}}>No Bike Found</h3>
//   }

//   return(

//     <div style={{border:"1px solid #ddd",padding:"20px",margin:"20px"}}>

//       <h2>{bike.name}</h2>
//       <img src={bike.image} width="250"/>

//       <p>Price : {bike.price}</p>

//       <h3>Spare Parts</h3>
//       <ul>
//         {bike.spareParts.map((item,index)=>(
//           <li key={index}>{item}</li>
//         ))}
//       </ul>

//       <h3>Gear</h3>
//       <ul>
//         {bike.gear.map((item,index)=>(
//           <li key={index}>{item}</li>
//         ))}
//       </ul>

//       <h3>Accessories</h3>
//       <ul>
//         {bike.accessories.map((item,index)=>(
//           <li key={index}>{item}</li>
//         ))}
//       </ul>

//     </div>

//   )
// }

// export default ResultCard;
function ResultCard({ bike }) {

  if (!bike) {
    return <h2 style={{textAlign:"center"}}>No Bike Found</h2>;
  }

  return (

    <div style={{
      display:"flex",
      justifyContent:"center",
      marginTop:"30px"
    }}>

      <div style={{
        width:"650px",
        border:"1px solid #ddd",
        borderRadius:"10px",
        padding:"20px",
        boxShadow:"0 4px 10px rgba(0,0,0,0.1)",
        background:"white"
      }}>

        <h2 style={{
        textAlign:"center",
        fontSize:"30px"
        
      }} >{bike.name}</h2>

        <img
          src={bike.image}
          alt={bike.name}
          style={{
            width:"100%",
            borderRadius:"8px"
          }}
        />

        <h3 style={{marginTop:"10px"}}>Price : {bike.price}</h3>

        <h3>Spare Parts</h3>
        <ul>
          {bike.spareParts.map((item,index)=>(
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h3>Gear</h3>
        <ul>
          {bike.gear.map((item,index)=>(
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h3>Accessories</h3>
        <ul>
          {bike.accessories.map((item,index)=>(
            <li key={index}>{item}</li>
          ))}
        </ul>

      </div>

    </div>

  );
}

export default ResultCard;