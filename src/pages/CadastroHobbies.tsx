import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './CadastroHobbies.css'

function CadastroHobby() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [nome, setNome] = useState('')
    const [descricao, setDescricao] = useState('')
    const [tipo, setTipo] = useState('')
    const [frequencia, setFrequencia] = useState('')
    const [nivel, setNivel] = useState('')
    const [status, setStatus] = useState('Ativo')

    useEffect(() => {
        if (id) {
            buscarHobbyPorId()
        }
    }, [id])

    async function buscarHobbyPorId() {
        try {
            const response = await axios.get(
                `http://localhost:8080/hobbies/${id}`
            )
            setNome(response.data.nome)
            setDescricao(response.data.categoria || response.data.descricao || '')
            setTipo(response.data.plataforma || response.data.tipo || '')
            setFrequencia(response.data.tempoSemanal || response.data.frequencia || '')
            setNivel(response.data.nivelHabilidade || response.data.nivel || '')
            setStatus(response.data.status)
        } catch (error) {
            console.error('Erro ao buscar hobby:', error)
            alert('Não foi possível carregar os dados do hobby. Verifique o servidor.')
        }
    }

    async function salvarHobby() {
        if (!nome || !descricao) {
            alert('Nome e categoria são obrigatórios.')
            return
        }

        const hobby = {
            nome,
            descricao,
            categoria: descricao,
            tipo,
            plataforma: tipo,
            frequencia,
            tempoSemanal: frequencia,
            nivel,
            nivelHabilidade: nivel,
            status
        }

        try {
            if (id) {
                await axios.put(
                    `http://localhost:8080/hobbies/${id}`,
                    hobby
                )
                alert('Hobby atualizado com sucesso!')
            } else {
                await axios.post(
                    'http://localhost:8080/hobbies',
                    hobby
                )
                alert('Hobby cadastrado com sucesso!')
            }
            navigate('/hobbies')
        } catch (error: any) {
            console.error('Erro ao salvar hobby:', error)
            if (error.response && error.response.data) {
                alert('Erro: ' + JSON.stringify(error.response.data))
            } else {
                alert('Não foi possível salvar o hobby. Verifique o servidor e o console.')
            }
        }
    }

    return (
        <div className="alunos-pagina">
            <div className="alunos-container">
                <div className="alunos-topo">
                    <div>
                        <h1>{id ? 'Editar Hobby' : 'Cadastro de Hobby'}</h1>
                        <p>Preencha os dados do hobby abaixo</p>
                    </div>
                    <button
                        className="alunos-botao-voltar"
                        onClick={() => navigate('/hobbies')}
                    >
                        Consultar hobbies
                    </button>
                </div>
                <div className="alunos-form-card alunos-form-centralizado">
                    <h2>{id ? 'Alterar hobby' : 'Novo hobby'}</h2>
                    <div className="alunos-formulario">
                        <input
                            type="text"
                            placeholder="Nome do hobby"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />
                        <select
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                        >
                            <option value="">Selecione a categoria</option>
                            <option value="Game">Game</option>
                            <option value="Esporte">Esporte</option>
                            <option value="Música">Música</option>
                            <option value="Leitura">Leitura</option>
                            <option value="Outro">Outro</option>
                        </select>
                        <input
                            type="text"
                            placeholder="Plataforma"
                            value={tipo}
                            onChange={(e) => setTipo(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Tempo semanal"
                            value={frequencia}
                            onChange={(e) => setFrequencia(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Nível de habilidade"
                            value={nivel}
                            onChange={(e) => setNivel(e.target.value)}
                        />
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Ativo">Ativo</option>
                            <option value="Pausado">Pausado</option>
                            <option value="Finalizado">Finalizado</option>
                        </select>
                        <button
                            className="alunos-botao-salvar"
                            onClick={salvarHobby}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar hobby'}
                        </button>
                        <button
                            className="alunos-botao-cancelar"
                            onClick={() => navigate('/logado')}
                        >
                            Voltar ao painel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CadastroHobby
