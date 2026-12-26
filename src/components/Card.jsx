function Card({children, title, description, color}) {
    return (
        <div className="card" style={{backgroundColor: color ?? '#ffffff'}}>
            <h3>{title}</h3>
            <p>{description}</p>
            {children}
        </div>
    )
}   

export default Card;