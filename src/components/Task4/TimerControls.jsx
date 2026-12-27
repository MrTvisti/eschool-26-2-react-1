function TimerControls({isRunning, onToggle, onBack, onForward, onReset}) {
    return (
        <div className="timerControls">
            <button type="button" className="button" onClick={onToggle}>
                {isRunning ? 'Стоп' : 'Старт'}
            </button>
            <button type="button" className="button" onClick={onBack}>
                -5 сек
            </button>
            <button type="button" className="button" onClick={onForward}>
                +5 сек
            </button>
            <button type="button" className="button" onClick={onReset}>
                Сброс
            </button>
        </div>
    );
}

export default TimerControls;