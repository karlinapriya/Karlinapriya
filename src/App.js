// import Home from "./pages/Home"

// function App(){
//   return(
//     <div>
//       <Home/>
//     </div>
//   )
// }

// export default App;


// import { BrowserRouter, Routes, Route } from "react-router-dom"

// import Navbar from "./components/Navbar"
// import Home from "./Home"
// import SpareParts from "./pages/SpareParts"
// import Gear from "./pages/Gear"
// import Accessories from "./pages/Accessories"

// function App(){

//   return(

//     <BrowserRouter>

//       <Navbar/>

//       <Routes>

//         <Route path="/" element={<Home/>}/>
//         <Route path="/spareparts" element={<SpareParts/>}/>
//         <Route path="/gear" element={<Gear/>}/>
//         <Route path="/accessories" element={<Accessories/>}/>

//       </Routes>

//     </BrowserRouter>

//   )

// }

// export default App;

// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import SpareParts from "./pages/SpareParts";
// import Gear from "./pages/Gear";
// import Accessories from "./pages/Accessories";
// import "./App.css";

// function App() {
//   return (
//     <BrowserRouter>

//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/spareparts" element={<SpareParts />} />
//         <Route path="/gear" element={<Gear />} />
//         <Route path="/accessories" element={<Accessories />} />
//       </Routes>

//     </BrowserRouter>
//   );
// }

// export default App;

import { BrowserRouter,Routes,Route } from "react-router-dom"

import Home from "./pages/Home"
import SpareParts from "./pages/SpareParts"
import Gear from "./pages/Gear"
import Accessories from "./pages/Accessories"
import BikeDetails from "./pages/BikeDetails"
import Navbar from "./components/Navbar"
import "./App.css";


function App(){

  return(

    <BrowserRouter>

      <Navbar/>

      <Routes>

        <Route path="/" element={<Home/>}/>
        <Route path="/spare" element={<SpareParts/>}/>
        <Route path="/gear" element={<Gear/>}/>
        <Route path="/accessories" element={<Accessories/>}/>
        <Route path="/bike/:name" element={<BikeDetails/>}/>

      </Routes>

    </BrowserRouter>

  )

}

export default App