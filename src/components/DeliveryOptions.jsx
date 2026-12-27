function DeliveryOptions({delivery, onChange}) {
    return (
        <div>
            <p>Способ получения:</p>
            <label>
                <input
                    type="radio"
                    className="field radio"
                    name="delivery-method"
                    value='pickup'
                    checked={delivery.method === 'pickup'}
                    onChange={() => onChange({method: 'pickup'})}
                />
                Самовывоз
            </label>
            <label>
                <input
                    type="radio"
                    className="field radio"
                    name="delivery-method"
                    value='courier'
                    checked={delivery.method === 'courier'}
                    onChange={() => onChange({method: 'courier'})}
                />
                Курьер
            </label>
            {delivery.method === 'courier' && (
                <>
                    <label>
                        <p>Адрес доставки:</p>
                        <input
                            type="text"
                            name="address"
                            value={delivery.address}
                            onChange={(e) => onChange({address: e.target.value})}
                        />
                    </label>
                    <label>
                        <input
                            type="checkbox"
                            checked={delivery.giftWrap}
                            onChange={(e) => onChange({giftWrap: e.target.checked})}
                        />
                        Подарочная упаковка (+100 руб.)
                    </label>
                </>
            )}
            {delivery.method === 'pickup' && (
                <label>
                    <p>Пункт выдачи:</p>
                    <select
                        value={delivery.point}
                        onChange={(e) => onChange({point: e.target.value})}
                    >
                        <option value="point1">Пункт выдачи №1</option>
                        <option value="point2">Пункт выдачи №2</option>
                        <option value="point3">Пункт выдачи №3</option>
                    </select>
                </label>
            )}
        </div>
    )
}

export default DeliveryOptions;