import { useState, useEffect } from 'react'
import './App.css'
import { Header } from './assets/components/Header.jsx'
import { AddTaskForm } from './assets/components/AddTaskForm.jsx'
import { Cards } from './assets/components/Cards.jsx'
import { Filters } from './assets/components/Filters.jsx'
import { ConfirmModal } from './assets/components/ConfirmModal.jsx'

function App() {
  const [filter, setFilter] = useState('all')
  const [cardsData, setCardsData] = useState(() => {
    const cardsStorage = JSON.parse(localStorage.getItem('cardsData'))
    return cardsStorage ? cardsStorage : []
  })

  const filteredData = cardsData.filter(card => {
    if (filter === 'complete') return card.isComplete
    if (filter === 'uncomplete') return !card.isComplete
    return true
  })

  const [pendingDeleteId, setPendingDeleteId] = useState(null)
  const pendingCard = cardsData.find(card => card.id === pendingDeleteId)

  const deleteItem = (id) => {
    setPendingDeleteId(id)
  }

  const confirmDelete = () => {
    setCardsData(prev => prev.filter(card => card.id !== pendingDeleteId))
    setPendingDeleteId(null)
  }

  const cancelDelete = () => {
    setPendingDeleteId(null)
  }

  // סוגר ריצה פעילה של הטיימר ומוסיף את הזמן שעבר ל-elapsed
  const stopRunningTimer = (card) => {
    if (!card.startedAt) return card
    return {
      ...card,
      elapsed: (card.elapsed ?? 0) + (Date.now() - card.startedAt),
      startedAt: null,
    }
  }

  const toggleComplete = (id) => {
    setCardsData(prev => prev.map(card => {
      if (card.id !== id) return card
      const updated = { ...card, isComplete: !card.isComplete }
      // כשמסמנים משימה כבוצעה, הטיימר שלה נעצר
      return updated.isComplete ? stopRunningTimer(updated) : updated
    }))
  }

  const startTimer = (id) => {
    setCardsData(prev => prev.map(card =>
      card.id === id && !card.startedAt
        ? { ...card, startedAt: Date.now() }
        : card
    ))
  }

  const stopTimer = (id) => {
    setCardsData(prev => prev.map(card =>
      card.id === id ? stopRunningTimer(card) : card
    ))
  }

  useEffect( ()=> {
      localStorage.setItem('cardsData', JSON.stringify(cardsData))
  },[cardsData])
  

  return (
    <>
      <Header />
      <div class="max-w-7xl m-auto p-4">
        <AddTaskForm cardsData={cardsData} setCardsData={setCardsData}/>
        <Filters filter={filter} setFilter={setFilter} cardsData={cardsData}/>
        <Cards cardsData={filteredData} onDelete={deleteItem} onToggle={toggleComplete} onStart={startTimer} onStop={stopTimer}/>
      </div>

      {pendingCard && (
        <ConfirmModal
          message={`Are you sure you want to delete "${pendingCard.description}"?`}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </>
  )
}

export default App
