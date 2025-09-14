import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainPage from './components/MainPage';
import ClickCounterProvider from './contexts/ClickCountContext.tsx';
import Test from './Test.tsx';

function App() {

  return (
    <ClickCounterProvider>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<MainPage color={'2'}/>}/>
        <Route path='/test-useref' element={<Test />}/>
      </Routes>
    </BrowserRouter>
    </ClickCounterProvider>  )
}

export default App
