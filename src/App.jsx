import React from 'react'
import Card from './Components/Card'

const App = () => {
  return (
    <>
    <Card name='Sukesh' age={20} content='Sukesh and I am an intern'/>
    <Card name='Alice' age={25} content='Alice is a software engineer'/>
    <Card name='Bob' age={30} content='Bob is a designer'/>
    <Card name='Charlie' age={35} content='Charlie is a manager'/>
    </>
  )
}

export default App
