// // function Navbar(){
// //   return(
// //     <div style={{background:"#111",color:"#fff",padding:"15px"}}>
// //       <h2>Bike Finder</h2>
// //     </div>
// //   )
// // }

// // export default Navbar;



// import { Link } from "react-router-dom"

// function Navbar(){

// return(

// <div style={{background:"#111",color:"#fff",padding:"15px"}}>

// <h2>Bike Finder</h2>

// <Link to="/" style={{color:"white",margin:"10px"}}>Home</Link>

// <Link to="/spareparts" style={{color:"white",margin:"10px"}}>
// Spare Parts
// </Link>

// <Link to="/gear" style={{color:"white",margin:"10px"}}>
// Gear
// </Link>

// <Link to="/accessories" style={{color:"white",margin:"10px"}}>
// Accessories
// </Link>

// </div>

// )

// }

// export default Navbar;
// import { Link } from "react-router-dom";


// function Navbar(){

//   return(

//     <div style={{
//       background:"#111",
//       padding:"15px",
//       display:"flex",
//       gap:"20px"
//     }}>

//       <Link style={{color:"white"}} to="/">Home</Link>
//       <Link style={{color:"white"}} to="/spareparts">Spare Parts</Link>
//       <Link style={{color:"white"}} to="/gear">Gear</Link>
//       <Link style={{color:"white"}} to="/accessories">Accessories</Link>

//     </div>

//   )
// }

// export default Navbar;
import { Link } from "react-router-dom";

function Navbar() {

  return (

    <div style={{
      background:"#111",
      padding:"15px",
      display:"flex",
      gap:"20px"
    }}>

      <Link style={{color:"white"}} to="/">Home</Link>

      <Link style={{color:"white"}} to="/spare">
        Spare Parts
      </Link>

      <Link style={{color:"white"}} to="/gear">
        Gear
      </Link>

      <Link style={{color:"white"}} to="/accessories">
        Accessories
      </Link>

    </div>

  );
}

export default Navbar;