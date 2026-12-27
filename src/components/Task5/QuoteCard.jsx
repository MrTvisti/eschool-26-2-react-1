function QuoteCard({quote}) {
    return (
        <div className="card quote">
            <p>{quote.quote}</p>
            <p>(c) {quote.author}</p>
        </div>
    );
}

export default QuoteCard;