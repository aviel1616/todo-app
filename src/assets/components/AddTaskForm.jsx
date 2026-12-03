import {useRef} from 'react'

export function AddTaskForm({cardsData, setCardsData}) {
    const inputRef = useRef('')
    const addTask = (event) => {
        event.preventDefault() 

        const today = new Date().toLocaleDateString('he-IL')
        
        const input = inputRef.current
        const inputDescription = input.value.trim()

        if (inputDescription.length<=2)
            return ''

        const newCard = {
            id: crypto.randomUUID(),
            number: (cardsData.at(-1)?.number ?? 0)+1,
            description: inputDescription,
            date: today,
            isComplete: false,
            elapsed: 0,
            startedAt: null,
        }
        setCardsData([...cardsData, newCard])
    
        input.value = ''
    }

    return (
        <>
            <div className="text-center">
                <h1 class="text-5xl font-bold text-gray-700 max-sm:text-[28px]">Eazy app to do list!</h1>
                <p class="p-4 text-lg text-gray-900">Manage your own to do list in easy way.</p>
            </div>

            <div class="flex flex-wrap justify-center m-4">
                <form class="w-sm" onSubmit={addTask}>
                    <div class="flex w-full -center gap-2">
                        <div class="grow">
                            <input ref={inputRef} class="w-full bg-white p-2 rounded-md shadow-lg outline-hidden" type="text" name="description" placeholder="What do you want to do?"/>
                        </div>
                        <div>
                            <button class="bg-blue-600 p-2 rounded-md text-white font-medium cursor-pointer hover:bg-blue-700" type="submit">Add to do</button>
                        </div>
                    </div>
                </form>
            </div>   
        </>

    )
}