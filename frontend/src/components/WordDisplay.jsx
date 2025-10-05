import React, { useState, useEffect } from 'react'

const WORDS = ['hello', 'user', 'start', 'typing', 'these', 'words']

const WordDisplay = () => {

  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  
  useEffect(() => {
    if (text == WORDS[index]) {
      setText('')
      setIndex((prev) => prev+1)
    }
  }, [text, index])

  const wordTypedCorrectly = () => {
    // const nextIndex = index + 1
    setIndex((prev) => prev+1)
    setDisplayedWord(WORDS[index])
    setText('')
  }

  return (
    <>
      <div className='word-display-wrapper'>
        <div className="current-word-wrapper">
          {WORDS[index]}
        </div>
        
      </div>
      <div className='input-box-wrapper'>
      <input
        type='text'
        className='text-input'
        placeholder='Start typing'
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
    </>
  )
}

export default WordDisplay
