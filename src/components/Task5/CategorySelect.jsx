function CategorySelect({value, onChange, categories}) {
    return (
        <select value={value} className="button" onChange={onChange}>
            {categories.map(c => (
                <option key={c.value} value={c.value}>
                    {c.label}
                </option>
            ))}
        </select>
    );
}

export default CategorySelect;