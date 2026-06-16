import './App.css'
import Menu from './components/Menu/Menu';
import PaginaPadrao from './components/PaginaPadrao/PaginaPadrao';
import Rodape from './components/Rodape/Rodape';
import Inicio from './paginas/Inicio/Inicio';
import SobreMim from './paginas/SobreMim/SobreMim';
import { BrowserRouter, Routes, Route } from 'react-router';

const App = () => {

  return (
    <BrowserRouter>
    <Menu />
     
   
      <Routes>
        <Route path='/' element={<PaginaPadrao />}>
          <Route index element={<Inicio />} />
          <Route path='sobremim' element={<SobreMim />} />
        </Route>
        <Route path='*' element={<h1>404 - Página Não Encontrada</h1>} />

      </Routes>

        <Rodape />
    </BrowserRouter>
  )
}

export default App