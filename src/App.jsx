import { useState } from 'react'

import './App.css'
import NavBar from './components/NavBar'
import { Container } from 'react-bootstrap'
import Header from './components/Header'
import Category from './components/Category'
import { items } from './dummyData'
import { FoodList } from './components/FoodList'

function App() {
  const [itemsData, setItemData] = useState(items)
  // Filtration by category 
  const filterCategory = (category) => {
    if (category === "الكل") {
      setItemData(items)
      return
    }
    const filteredData = items.filter((item) => item.category === category)
    setItemData(filteredData)
  }
  // filtar by search term (title)
  const filterBySearch = (searchTerm) => {
    const term = searchTerm.trim();
    if (term === "") return;

    const newArr = items.filter((item) =>
      item.title.includes(term)
    );

    setItemData(newArr);
  };




  return (
    <>
      <NavBar filterBySearch={filterBySearch} />
      <Container>
        <Header />
        <Category filterCategory={filterCategory} />
        <FoodList itemsData={itemsData} />
      </Container>
    </>
  )
}

export default App
