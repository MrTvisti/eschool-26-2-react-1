import { useState, useRef } from 'react';
import { initialCards } from '../../assets/constants.js';
import CardList from './CardList.jsx'

export default function CardsControlled() {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);
    
    const filtered = initialCards.filter(card => 
        card.title.toLowerCase().includes(query.toLowerCase()) ||
        card.description.toLowerCase().includes(query.toLowerCase())
    );
    const handleClear = () => {
        setQuery('');
        inputRef.current.focus();
    }

    return (
        <div>
            <h1>Задание 3</h1>
            <h2>Контролируемый инпут</h2>
            <input
                ref={inputRef}
                className="button"
                type="text"
                value={query}
                onChange= {(e) => setQuery(e.target.value)}
                placeholder="Поиск..."
            />
            <button type="button" className="button" onClick={handleClear}>
                Очистить
            </button>
            <CardList cards={filtered} />
        </div>
    );
}