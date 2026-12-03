import { CardItem } from './CardItem.jsx'

export function Cards({ cardsData, onDelete, onToggle, onStart, onStop }) {
    const colors = ['text-blue-500', 'text-green-500', 'text-red-500', 'text-black']

    return (
        <div className="grid lg:grid-cols-4 md:grid-cols-3 gap-4">
            {cardsData.length===0 && <div className="col-span-full text-center text-red-700">no items.</div>}

            {cardsData.map((item) => {
                return (
                    <CardItem
                        key={item.id}
                        number={item.number}
                        description={item.description}
                        date={item.date}
                        color={colors[(item.number - 1) % colors.length]}
                        isComplete={item.isComplete}
                        onDelete={() => onDelete(item.id)}
                        onToggle={() => onToggle(item.id)}
                        elapsed={item.elapsed ?? 0}
                        startedAt={item.startedAt ?? null}
                        onStart={() => onStart(item.id)}
                        onStop={() => onStop(item.id)}
                    />
                )
            })}
        </div>
    )
}
