function TimerDisplay({seconds, isRunning}) {
    const minutes = Math.floor(seconds / 60);
    const secs = (seconds % 60);
    const time = `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    
    return (
        <div className={`timer ${isRunning ? 'timerActive' : ''}`}>
            {time}
        </div>
    );
}

export default TimerDisplay;