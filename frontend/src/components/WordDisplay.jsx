import React, { useState } from 'react'

const WORDS = ['hello', 'user', 'start', 'typing', 'these', 'words']

const WordDisplay = () => {

  const [displayedWord, setDisplayedWord] = useState('')
  const [typedCorrectly, setTypedCorrected] = useState(false)

  return (
    <div className='word-display-wrapper'>
      <ul className="word-list">
        {WORDS.map((word, index) => (
          <li key={index}>
            {word}
          </li>
        ))}
      </ul>
      
    </div>
  )
}

export default WordDisplay
