import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cabecalho from './components/Cabecalho'
import Rodape from './components/Rodape'
import HomePage from './pages/HomePage'
import UsuariosPage from './pages/UsuariosPage'
import CadastrarPage from './pages/CadastrarPage'
import FuncionariosPage from './pages/FuncionariosPage'
import CadastrarFuncionarioPage from './pages/CadastrarFuncionarioPage'

function App() {
  return (
    <>
      <BrowserRouter>
        <Cabecalho />
        <main>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/lista-usuarios' element={<UsuariosPage />} />
            <Route path='/cadastrar-usuario' element={<CadastrarPage />} />
            <Route path='/lista-funcionarios' element={<FuncionariosPage />} />
            <Route path='/cadastrar-funcionario' element={<CadastrarFuncionarioPage />} />
          </Routes>
        </main>
        <Rodape />
      </BrowserRouter>
    </>
  )
}

export default App
