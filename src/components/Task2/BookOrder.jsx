import { useState } from 'react';
import BookCard from './BookCard.jsx';
import DeliveryOptions from './DeliveryOptions.jsx';
import GiftSection from './GiftSection.jsx';
import OrderSummary from './OrderSummary.jsx';

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

export default function BookOrder() {
    const [books, setBooks] = useState(initialBooks);
    const [delivery, setDelivery] = useState({
        method: 'pickup', 
        address: '',
        giftWrap: false,
        point: ''
    });
    const [isGift, setIsGift] = useState(false);
    const [giftNote, setGiftNote] = useState('');
    const [sent, setSent] = useState(false);

    const updateBook = (id, patch) => {
        setBooks(prev => prev.map(b => b.id === id ? {...b, ...patch} : b));
        setSent(false);
    }
    const updateDelivery = (patch) => {
        setDelivery(prev => ({...prev, ...patch}))
        setSent(false);
    }
    const updateGift = (patch) => {
        if ('isGift' in patch) {
            setIsGift(patch.isGift);
        }
        if ('giftNote' in patch) {
            setGiftNote(patch.giftNote);
        }
        setSent(false);
    }

    const booksCount = books.reduce((sum, b) => sum + b.qty, 0);
    const total = books.reduce((sum, b) => {
        const coverExtra = b.type === 'paper' && b.cover === 'hard' ? 200: 0;
        return sum + b.qty * (b.price + coverExtra);
    }, 0) + (delivery.giftWrap ? 100 : 0);

    return (
        <>
            <h1>Задание 2</h1>
            <div>
                <div className="rowCards">
                    {books.map(book => (<BookCard 
                        key={book.id} 
                        book={book} 
                        onChange={patch => updateBook(book.id, patch)}
                        />))
                    }
                </div>
                <DeliveryOptions 
                    delivery={delivery}
                    onChange={updateDelivery}
                />
                <GiftSection 
                    isGift={isGift}
                    giftNote={giftNote}
                    onChange={updateGift}
                />
                <OrderSummary 
                    booksCount={booksCount}
                    total={total}
                />
            </div>
            <button type="button"
                    className="button"
                    name="save" 
                    disabled={booksCount === 0 || sent} 
                    onClick={() => setSent(true)}
            >
                Оформить заказ
            </button>
            <button type="button"
                    className="button"
                    name="reset" 
                    onClick={() => {
                        setBooks(initialBooks.map(b => ({...b}))); // чтобы не выводил те же самые изменённые данные
                        setDelivery({method: 'pickup', address: '', giftWrap: false, point: ''});
                        setIsGift(false);
                        setGiftNote('');
                        setSent(false);
                    }}
            >
                Сбросить
            </button>
            {sent && <pre>{JSON.stringify({ books, delivery, isGift, giftNote, booksCount, total }, null, 2)}</pre>}
        </>
    );
}