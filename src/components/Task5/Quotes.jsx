import { useState, useEffect } from 'react';
import { CATEGORIES } from '../../assets/constants.js';
import CategorySelect from './CategorySelect.jsx';
import QuoteCard from './QuoteCard.jsx';

export default function Quotes() {
    const [quote, setQuote] = useState(null);
    const [category, setCategory] = useState('');
    const [status, setStatus] = useState('loading');
    const [requestId, setRequestId] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        const url = requestId === 0 
            ? '/api/quoteoftheday' 
            : '/api/randomquotes' + (category ? `?categories=${category}` : '');

        const fetchQuote = async() => {
            setStatus('loading');
            try {
                const response = await fetch(url, {signal: controller.signal});
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const data = await response.json();
                setQuote(data[0]);
                setStatus('ready');
            } catch (error) {
                if (error.name === 'AbortError') return;
                setStatus('error');
            }
        }
        fetchQuote();

        return () => {
            controller.abort();
        }
    }, [category, requestId])

    const handleRandom = () => {
        setCategory('');
        setRequestId(prev => prev + 1);
    }

    return (
        <div>
            <h1>Задание 5</h1>
            <h2>Цитаты (api-ninjas.com)</h2>
            <CategorySelect 
                value={category}
                onChange={(e) => {
                    setCategory(e.target.value);
                    setRequestId(prev => prev + 1);
                }}
                categories={CATEGORIES}
            />
            <button type="button" onClick={handleRandom}>
                Получить случайную цитату
            </button>
            {status === 'loading' && <p>Загрузка...</p>}
            {status === 'ready' && quote && (
                <>
                    {requestId === 0 && <p className="dayQuote bold">Цитата дня</p>}
                    <QuoteCard quote={quote} />
                </>
            )}
            {status === 'error' && <p>Ошибка загрузки</p>}
        </div>
    );
}