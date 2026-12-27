import { useState, useEffect } from 'react';
import TimerControls from './TimerControls.jsx';
import TimerDisplay from './TimerDisplay.jsx';

export default function Timer() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (isRunning) {
            const intervalId = setInterval(() => {
                setSeconds(s => s + 1);
            }, 1000);
            return () => {
                clearInterval(intervalId);
            };
        }
    }, [isRunning]);
    
    const toggle = () => setIsRunning(s => !s);
    const forward = () => setSeconds(s => s + 5);
    const back = () => setSeconds(s => Math.max(0, s - 5));
    const reset = () => {
        setSeconds(0);
        setIsRunning(false);
    }
    
    return (
        <div>
            <h1>Задание 4</h1>
            <TimerDisplay seconds={seconds} isRunning={isRunning}/>
            <TimerControls 
                isRunning={isRunning} 
                onToggle={toggle}
                onBack ={back}
                onForward={forward}
                onReset={reset}
            />
        </div>
    );
}