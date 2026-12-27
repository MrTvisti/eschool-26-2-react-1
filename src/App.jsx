import './App.css'
import Header from './components/Task1/Header.jsx'
import Container from './components/Task1/Container.jsx'
import BookOrder from './components/Task2/BookOrder.jsx'
import CardsControlled from './components/Task3/CardsControlled.jsx'
import CardsUncontrolled from './components/Task3/CardsUncontrolled.jsx'

function App() {
  return (
    <>
      <Header />
      <Container />
      <BookOrder />
      <CardsControlled />
      <CardsUncontrolled />
    </>
  );
}

export default App
