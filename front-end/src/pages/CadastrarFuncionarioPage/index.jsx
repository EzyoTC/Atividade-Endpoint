import { useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function CadastrarPage() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [cargo, setCargo] = useState('')
  const [salario, setSalario] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem('')
    setErro('')

    try {
      await api.post('/funcionarios', { nome, email, cargo, salario })
      setNome('')
      setEmail('')
      setCargo('')
      setSalario('')
      setMensagem('Funcionário cadastrado com sucesso.')
    } catch (error) {
      console.error('Erro ao cadastrar funcionário:', error)
      setErro('Não foi possível cadastrar. Verifique se o servidor está em execução e tente novamente.')
    }
  }

  return (
    <section className='cadastro-page'>
      <div className='cadastro-heading'>
        <span className='cadastro-eyebrow'>SENAI · BAHIA</span>
        <h1>Cadastrar funcionário</h1>
        <p>Preencha os dados abaixo para adicionar um funcionário à lista.</p>
      </div>

      <form className='cadastro-form' onSubmit={handleSubmit}>
        <label htmlFor='nome'>Nome completo</label>
        <input
          autoComplete='name'
          id='nome'
          onChange={event => setNome(event.target.value)}
          placeholder='Ex.: Ana Silva'
          required
          value={nome}
        />

        <label htmlFor='email'>E-mail</label>
        <input
          autoComplete='email'
          id='email'
          onChange={event => setEmail(event.target.value)}
          placeholder='nome@exemplo.com'
          required
          type='email'
          value={email}
        />

        <label htmlFor='cargo'>Cargo</label>
        <input
          autoComplete='job-title'
          id='cargo'
          onChange={event => setCargo(event.target.value)}
          placeholder='Ex.: Desenvolvedor Front-end Júnior  '
          required
          type='text'
          value={cargo}
        />

        <label htmlFor='salario'>Salário</label>
        <input
          autoComplete='salary'
          id='salario'
          onChange={event => setSalario(event.target.value)}
          placeholder='Ex.: 3500.00'
          required
          type='number'
          value={salario}
        />

        <button type='submit'>Cadastrar funcionário</button>

        {mensagem && <p aria-live='polite' className='cadastro-feedback sucesso'>{mensagem}</p>}
        {erro && <p aria-live='assertive' className='cadastro-feedback erro'>{erro}</p>}
      </form>
    </section>
  )
}