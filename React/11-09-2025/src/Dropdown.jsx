import { useState } from "react";
function Dropdown() {
    const [selectedCity, setSelectedCity] = useState("Noida");
    let cities = ["Noida", "Delhi", "Mumbai", "Chennai"];
    return (
        <div>
            Select a City:
            <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                {cities.map((city) => (
                    <option key={city} value={city}>
                        {city}
                    </option>
                ))}
            </select>
            You have selected: {selectedCity}
        </div>
    );
}
export default Dropdown;    
            