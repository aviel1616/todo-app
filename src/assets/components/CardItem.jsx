import { useState, useEffect } from 'react'
import { TrashIcon, CheckIcon, CheckCircleIcon, PlayIcon, PauseIcon } from '@heroicons/react/24/solid';

// ממיר מילישניות לפורמט 00:00:00
function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000)
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60
    return [hours, minutes, seconds].map(n => String(n).padStart(2, '0')).join(':')
}

export function CardItem({ number, description, date, color, isComplete, onDelete, onToggle, elapsed = 0, startedAt = null, onStart, onStop }) {
    const isRunning = typeof startedAt === 'number'
    const [now, setNow] = useState(() => Date.now())

    // כשהטיימר רץ, מעדכנים את now כל שנייה כדי שהתצוגה תתקדם
    useEffect(() => {
        if (!isRunning) return
        const interval = setInterval(() => setNow(Date.now()), 1000)
        return () => clearInterval(interval)
    }, [isRunning])

    const safeElapsed = Number.isFinite(elapsed) ? elapsed : 0
    const totalTime = safeElapsed + (isRunning ? Math.max(0, now - startedAt) : 0)

    return (
        <div className="bg-white rounded-md p-4 shadow-sm transition duration-200 hover:shadow-lg hover:-translate-y-2">
            <h2 className={`${isComplete ? 'line-through' : ''} text-lg ${color} font-medium`}>card #{number}</h2>
            <p className={isComplete ? 'line-through text-gray-400' : ''}>{description}</p>
            <div className="flex items-center gap-2 pt-2">
                <span className={`font-mono ${isRunning ? 'text-green-600' : 'text-gray-500'}`}>{formatTime(totalTime)}</span>
                {!isComplete && (
                    isRunning
                        ? <button type="button" className="cursor-pointer" onClick={onStop} title="Stop timer"><PauseIcon className="size-5 text-gray-700" /></button>
                        : <button type="button" className="cursor-pointer" onClick={onStart} title="Start timer"><PlayIcon className="size-5 text-green-600" /></button>
                )}
            </div>
            <div>
                <div className="flex flex-nowrap justify-between pt-2 ps-0 pb-0">
                    <div className="order-last text-gray-500 font-medium">{date}</div>
                    <div className="flex">
                        <button className="cursor-pointer" onClick={onDelete}><TrashIcon className="size-5 text-red-500" /></button>
                        <button className="cursor-pointer" onClick={onToggle}>
                            {isComplete
                                ? <CheckCircleIcon className="size-5 text-blue-700" />
                                : <CheckIcon className="size-5 text-blue-700" />
                            }
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
