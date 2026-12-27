import { useState } from 'react';
import Greeting from './Greeting.jsx';
import NameChangeButton from './NameChangeButton.jsx';

const names = ['Ваня', 'Ангелина', 'Дима', 'Настя', 'Матвей'];
const getRandomName = () => names[Math.floor(Math.random() * names.length)];

export default function Container() {
    const [name, setName] = useState(() => getRandomName());
    const [changed, setChanged] = useState(false);

    const changeName = () => {
        let otherName = getRandomName();
        while (otherName === name) {
            otherName = getRandomName();
        }
        setName(otherName);
        setChanged(true);
    }

    return (
        <>
            <div>
                <Greeting name={name} changed={changed}/>
                <NameChangeButton onNameChange={changeName}/>
            </div>
        </>
    )
}