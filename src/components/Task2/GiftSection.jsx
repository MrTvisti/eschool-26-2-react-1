function GiftSection({isGift, giftNote, onChange}) {
    return (
        <div >
            <label>
                <input 
                    type="checkbox"
                    className="field"
                    checked={isGift}
                    onChange={(e) => onChange({isGift: e.target.checked})}
                />
                Это подарок
            </label>
            {isGift && (
                <label className="caption">
                    <p>Подпись поздравительной открытки:</p>
                    <textarea
                        name="giftNote"
                        value={giftNote}
                        onChange={(e) => onChange({giftNote: e.target.value})}
                    />
                </label>
            )}
        </div>
    )
}

export default GiftSection