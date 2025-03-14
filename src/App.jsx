import { Button } from 'react-bootstrap';
import NavbarLayout from './Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './pages/home';
import ContactPage from './pages/contact';
import DashboardPage from './pages/dashboard';
import Detail from './pages/detail';
import Management from './pages/management';


function App() {

  return (
    <>
      <NavbarLayout />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path='/dashboard' element={<DashboardPage />} />
          <Route path='/student/:id' element={<Detail />} />
          <Route path='/management' element={<Management />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
