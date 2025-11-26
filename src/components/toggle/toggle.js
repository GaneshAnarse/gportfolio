import "./toggle.css"

function toggle({handleChange, isChecked}) {
    return (
        <div className="toggle-container">
            <input
                type="checkbox"
                id="check"
                onChange={handleChange}
                checked={isChecked}></input>
            <label htmlFor="check">Dark mode</label>
        </div>
    );
}

export default toggle;