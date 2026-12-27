function BookCard({book, onChange}) {
    return (
        <div className='card bookCard'>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <p className="price bold">Стоимость: {book.price} руб.</p>
            <div className='bookControls'>
                <p>Количество экземпляров: {book.qty}</p>
                <button type='button' onClick={() => onChange({ qty: Math.max(0, book.qty - 1)})}>
                    -
                </button>
                <button type='button' onClick={() => onChange({ qty: book.qty + 1})}>
                    +
                </button>
            </div>
            <p>Тип книги:</p>
            <label >
                <input
                    type="radio"
                    className="field radio"
                    name={`type-${book.id}`}
                    value="paper"
                    checked={book.type === "paper"}
                    onChange={() => onChange({type: "paper"})}
                />
                Бумажная
            </label>
            <label>
                <input
                    type="radio"
                    className="field radio"
                    name={`type-${book.id}`}
                    value="ebook"
                    checked={book.type === "ebook"}
                    onChange={() => onChange({type: "ebook"})}
                />
                Электронная
            </label>
            {book.type === 'paper' && (
                <label>
                    <p>Обложка книги:</p>
                    <select
                        value={book.cover}
                        onChange={(e) => onChange({cover: e.target.value})}
                    >
                        <option value="soft">Мягкая (+0 руб.)</option>
                        <option value="hard">Твёрдая (+200 руб.)</option>
                    </select>
                </label>
            )}
        </div>
    )
}

export default BookCard;