import Navbarf from './Components/Navbar'
import Homef from './Components/Home'
import Aboutf from './Components/About'
import Teamf from './Components/Team'
import Missionf from './Components/Mission'
import Servicef from './Components/Service'
import Contactf from './Components/Contact'
import NotFoundf from './Components/NotFound'
import { Route, Routes } from 'react-router-dom'
import Navigate from './Navigate'
const App = () => {
  return (
    <div className='App'>
      <Navbarf />
      <Navigate/>
      <Routes>
        <Route path='/' element={<Homef />} />
        <Route path='/About' element={<Aboutf />}>
          <Route path='Team' element={<Teamf />} />
          <Route path='Mission' element={<Missionf />} />
        </Route>
        <Route path='/Service' element={<Servicef />} />
        <Route path='/Contact' element={<Contactf />} />
        <Route path='*' element={<NotFoundf />} />
      </Routes>
    </div>
  )
}

export default App