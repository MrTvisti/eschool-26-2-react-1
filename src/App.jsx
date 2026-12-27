import { useState } from 'react'
import Header from './components/Header.jsx'
import Container from './components/Container.jsx'
import BookOrder from './components/BookOrder.jsx'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <Container />
      <BookOrder />
    </>
  );
}

export default App
