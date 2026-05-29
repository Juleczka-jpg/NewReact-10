function SimpleButton({ label, onClick, color }) {
    const buttonStyle = {
        backgroundColor: color,
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
    };
    return (
        <button style={buttonStyle} onClick={onClick}>
            {label}
        </button>
    )
}

export default SimpleButton
