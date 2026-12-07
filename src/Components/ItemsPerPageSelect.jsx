function ItemsPerPageSelect({ value, onChange }) {
    return (
        <label className="flex flex-wrap items-center gap-2">
            <span>პროდუქტების რაოდენობა:</span>
            <select
                value={value}
                onChange={onChange}
                className="rounded-lg border border-(--line-color-light) bg-(--card-surface) px-3 py-2"
            >
                {[5, 10, 15, 20].map((count) => (
                    <option key={count} value={count}>{count}</option>
                ))}
            </select>
        </label>
    );
}

export default ItemsPerPageSelect;
