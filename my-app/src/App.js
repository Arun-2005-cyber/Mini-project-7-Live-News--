import React from 'react'
import Navbar from './components/navbar.jsx'
import News from './components/news.jsx'
import { BrowserRouter as Router ,Routes,Route} from 'react-router-dom';
function App() {


  
  return (
    <>
      <div>
        <Router>
<Navbar />
<Routes>
  <Route path="/" element={<News key="general" pageSize={9} country="in"/>}/>
  <Route path="/business" element={<News key="business" pageSize={9} category="business"country="in"/>}/>
  <Route path="/health" element={<News key="health" pageSize={9} category="health"country="in"/>}/>
  <Route path="/sports" element={<News key="sports" pageSize={9} category="sports"country="in"/>}/>
  <Route path="/technology" element={<News key="techonology" pageSize={9} category="technology"country="in"/>}/>
  <Route path="/entertainment" element={<News key="entertainment" pageSize={9} category="entertainment"country="in"/>}/>
  <Route path="/general" element={<News key="general" pageSize={9} category="general"country="in"/>}/>
</Routes>
        </Router>
        
       
      </div>
      
    </>

  )
}

export default App