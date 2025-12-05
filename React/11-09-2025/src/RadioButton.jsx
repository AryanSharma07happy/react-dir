import {useState} from 'react'
function RadioButton() {
    const [selectedGender, setSelectedGender] = useState('male');

    return (
        <div>
            <input type="radio" name="gender" id="Male" checked={selectedGender === 'Male'} onChange={(e) => setSelectedGender(e.target.id)} />
            <label htmlFor="Male">Male</label>
            <input type="radio" name="gender" id="Female" checked={selectedGender === 'Female'} onChange={(e) => setSelectedGender(e.target.id)} />
            <label htmlFor="Female">Female</label><br />
            You have selected: {selectedGender}
        </div>
    );
}
export default RadioButton;