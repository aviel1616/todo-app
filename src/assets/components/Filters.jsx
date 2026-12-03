export function Filters({ filter, setFilter, cardsData }) {
    const total = cardsData.length
    const completed = cardsData.filter(card => card.isComplete).length
    const uncompleted = total - completed

    const options = [
        { value: 'all', label: 'All', count: total },
        { value: 'complete', label: 'Completed', count: completed },
        { value: 'uncomplete', label: 'Uncompleted', count: uncompleted },
    ]

    return (
        <div className="flex justify-center gap-2 p-4">
            {options.map(option => (
                <button
                    key={option.value}
                    type="button"
                    onClick={() => setFilter(option.value)}
                    className={`px-3 py-1 rounded-md cursor-pointer ${
                        filter === option.value
                            ? 'bg-blue-600 text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                >
                    ({option.count}) {option.label}
                </button>
            ))}
        </div>
    )
}
