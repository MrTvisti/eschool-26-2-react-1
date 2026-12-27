import { useState } from 'react';
import Greeting from './Greeting.jsx';
import NameChangeButton from './NameChangeButton.jsx';
import Card from '../common/Card.jsx'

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
            <div className="rowCards">
                <Card title="Понедельник" description="Первый день недели" color="#6b94df">
                    ПН
                    <br></br>
                    День бездельник
                </Card>
                <Card title="Вторник" description="Второй день недели" color="#2eba4f">
                    ВТ
                    <br></br>
                    День мухоморник
                </Card>
                <Card title="Среда" description="Третий день недели" color="#f0e762">
                </Card>
                <Card title="Четверг" description="Четвёртый день недели" color="#e38827">
                    ЧТ
                </Card>
                <Card title="Пятница" description="Пятый день недели" color="#b05ff7">
                    (Последний рабочий день)
                </Card>
                <Card title="Суббота и Воскресенье" description="Выходные" color="#ec96e2">
                    СБ
                    <br></br>
                    И
                    <br></br>
                    ВС
                </Card>
            </div>
        </>
    )
}