import { useEffect, useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function FuncionariosPage() {
  const [funcionarios, setFuncionarios] = useState([])
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function fetchFuncionarios() {
      try {
        const response = await api.get('/funcionarios')
        setFuncionarios(Array.isArray(response.data) ? response.data : [])
      } catch (error) {
        console.error('Erro ao buscar funcionários:', error)
        setErro('Não foi possível carregar os funcionários. Verifique se a API está em execução.')
      } finally {
        setCarregando(false)
      }
    }

    fetchFuncionarios()
  }, [])

  return (
    <div className='funcionarios-page'>
      <div className='funcionarios-heading'>
        <div>
          <span className='funcionarios-eyebrow'>SENAI · BAHIA</span>
          <h1>Funcionários</h1>
          <p>Consulte os funcionários cadastrados no sistema.</p>
        </div>
        <span className='usuarios-count'>{funcionarios.length} {funcionarios.length === 1 ? 'funcionário' : 'funcionários'}</span>
      </div>
      <ul className='usuarios-list'>
          {funcionarios.map(funcionario => (
            <li className='usuario-card' key={funcionario.id ?? funcionario.email}>
              <span className='usuario-avatar' aria-hidden='true'>
                {funcionario.nome?.charAt(0).toUpperCase()}
              </span>
              <div className='usuario-info'>
                <strong>{funcionario.nome}</strong>
                <a href={`mailto:${funcionario.email}`}>{funcionario.email}</a>
                {funcionario.cargo && <span>{funcionario.cargo}</span>}
              </div>
              {funcionario.salario != null && (
                <span className='usuario-telefone'>
                  R$ {Number(funcionario.salario).toLocaleString('pt-BR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </span>
              )}
            </li>
          ))}
      </ul>
      {carregando && <p className='funcionarios-feedback'>Carregando funcionários...</p>}
      {!carregando && erro && <p className='funcionarios-feedback erro' role='alert'>{erro}</p>}
      {!carregando && !erro && funcionarios.length === 0 && (
        <p className='funcionarios-feedback'>Nenhum funcionário cadastrado.</p>
      )}
    </div>
  )
}