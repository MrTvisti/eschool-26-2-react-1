function Greeting({name, changed}) {
    return (changed ? <p>Привет, у тебя поменялось имя, теперь ты {name}!</p> : <p>Привет, {name}!</p>);
}

export default Greeting;