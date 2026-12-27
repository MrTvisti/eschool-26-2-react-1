function OrderSummary({booksCount, total}) {
    return (
        <>
            <p className="bold">Итого:</p>
            <hr className="line" />
            <div className="inline">
                <div className="inline">
                    <p>Кол-во книг:</p>
                    <p>{booksCount}</p>
                </div>
                <div className="inline">
                    <p>Итоговая сумма:</p>
                    <p>{total}</p>
                </div>
            </div>
        </>
    )
}

export default OrderSummary;