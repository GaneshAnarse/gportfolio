import "./toggle.css"

function toggle({handleChange, isChecked}) {
    return (
        <div className="toggle-container">
            <input
                type="checkbox"
                id="check"
                className="toggle"
                onChange={handleChange}
                checked={isChecked}></input>
            <label htmlFor="check" className="switch">Dark mode</label>
        </div>
    );
}

export default toggle;