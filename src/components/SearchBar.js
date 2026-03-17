import { useState } from "react"
import bikes from "../data/bikes"

function SearchBar({ onSearch }) {

  const [text, setText] = useState("")
  const [suggestions, setSuggestions] = useState([])

  const handleChange = (e) => {

    const value = e.target.value
    setText(value)

    if (value.length > 0) {

      const filtered = bikes.filter((bike) =>
        bike.name.toLowerCase().includes(value.toLowerCase())
      )

      setSuggestions(filtered)

    } else {
      setSuggestions([])
    }

  }

  const selectBike = (name) => {
    setText(name)
    setSuggestions([])
    onSearch(name)
  }

  return (

    <div style={{ textAlign: "center", margin: "20px" }}>

      <input
        type="text"
        placeholder="Search Bike..."
        value={text}
        onChange={handleChange}
        style={{ padding: "10px", width: "250px" }}
      />

      <button onClick={() => onSearch(text)}>
        Search
      </button>

      <div>

        {suggestions.map((bike, index) => (

          <div
            key={index}
            onClick={() => selectBike(bike.name)}
            style={{
              cursor: "pointer",
              background: "#eee",
              margin: "5px",
              padding: "5px",
              width: "250px",
              marginLeft: "auto",
              marginRight: "auto"
            }}
          >

            {bike.name}

          </div>

        ))}

      </div>

    </div>

  )
}

export default SearchBar;