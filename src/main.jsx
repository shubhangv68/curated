import ReactDOM from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './Home.jsx'
import Detail from './Detail.jsx'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <HashRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/r/:id" element={<Detail />} />
    </Routes>
  </HashRouter>
)
