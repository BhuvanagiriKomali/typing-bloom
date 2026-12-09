import './App.css'
import { useState } from 'react'

function App() {
  const [isTyping, setIsTyping] = useState(false)
  const [typedText, setTypedText] = useState('')
  const passage = 'The quick brown fox jumps over the lazy dog.'
const correctCharacters = [...typedText].filter(
  (letter, index) => letter === passage[index]
).length
const accuracy =
  typedText.length === 0
    ? 0
    : Math.round((correctCharacters / typedText.length) * 100)
  return (
    <main>
  <h1>Typing Bloom</h1>
  <p>Small steps, wonderful progress.</p>

  <p className="passage">
    {passage}
  </p>

  <button type="button" onClick={() => setIsTyping(true)}>
    {isTyping ? 'Practice started!' : 'Start practice'}
  </button>

  {isTyping && (
    <><textarea
          autoFocus
          placeholder="Start typing here..."
          value={typedText}
          onChange={(event) => setTypedText(event.target.value)} /><p>{typedText.length} characters typed</p></>
  )}
  <p>Correct characters: {correctCharacters}</p>
<p>Accuracy: {accuracy}%</p>

</main>
  )
}

export default App