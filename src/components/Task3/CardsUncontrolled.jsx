import { useState, useRef} from 'react';
import { initialCards} from '../../assets/constants.js';
import CardList from './CardList.jsx';

export default function CardsUncontrolled() {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);

    const filtered = initialCards.filter(card => 
        card.title.toLowerCase().includes(query.toLowerCase()) ||
        card.description.toLowerCase().includes(query.toLowerCase())
    );

    const handleClear = () => {
        setQuery('');
        inputRef.current.value = '';
        inputRef.current.focus();
    };

    return (
        <div>
            <h2>Неконтролируемый инпут</h2>
            <input 
                ref={inputRef}
                className="button"
                type="text"
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск..."
            />
            <button type="button" className="button" onClick={handleClear}>
                Очистить
            </button>
            <CardList cards={filtered} />
        </div>
    );
}