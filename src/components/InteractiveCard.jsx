import { useState } from 'react'
export default function InteractiveCard() {
    const [backgroundColor, setBackgroundColor] = useState('white');
    const title = "Tytuł";
    const description = "Opis.";

    const cardStyle = {
        backgroundColor: backgroundColor,
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
    };

    return (
        <div style={cardStyle}
             onClick={() => alert(title)}
             onMouseEnter={() => setBackgroundColor('lightblue')}
             onMouseLeave={() => setBackgroundColor('white')}>

            <h2>{title}</h2>
            <p>{description}</p>

        </div>
 );

} 