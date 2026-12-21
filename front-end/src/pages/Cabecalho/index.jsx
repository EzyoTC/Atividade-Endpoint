import { Link, NavLink } from 'react-router-dom'
import '../../components/Cabecalho/styles.css'

export default function Cabecalho() {
  return (
    <div className='site-header'>
      <header>
        <Link className='site-brand' to='/'>Gestão SENAI</Link>
        <nav>
          <NavLink to='/lista-usuarios'>Usuários</NavLink>
          <NavLink to='/cadastrar-usuario'>Cadastrar usuário</NavLink>
          <NavLink to='/lista-funcionarios'>Funcionários</NavLink>
          <NavLink to='/cadastrar-funcionario'>Cadastrar funcionário</NavLink>
        </nav>
      </header>
    </div>
  )
}