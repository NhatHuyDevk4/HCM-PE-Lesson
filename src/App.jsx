import { Button } from 'react-bootstrap';
import NavbarLayout from './Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './pages/home';
import Detail from './pages/detail';
import Management from './pages/management';
import AllLessonScreen from './pages/allLesson';
import CompletedLessonsScreen from './pages/CompletedLessons';


function App() {

  return (
    <>
      <NavbarLayout />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/qe123123/lesson/:id' element={<Detail />} />
          <Route path='/add' element={<Management />} />
          <Route path='/qe123123/all-lessons' element={<AllLessonScreen />} />
          <Route path='/qe123123/completed-lesson' element={<CompletedLessonsScreen />} />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
