import React from 'react'
import Main from './items/main/Main'

// journal — один из JOURNALS (journals.js).
export default function JournalPage({ journal }) {
  return (
    <div>
      <Main journal={journal} />
    </div>
  )
}
