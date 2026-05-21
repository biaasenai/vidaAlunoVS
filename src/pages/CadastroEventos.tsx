import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './CadastroEventos.css'

function CadastroEvento() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [nome, setNome] = useState('')
    const [descricao, setDescricao] = useState('')
    const [horario, setHorario] = useState('')
    const [data, setData] = useState('')
    const [local, setLocal] = useState('')
    const [tipo, setTipo] = useState('Palestra')

    useEffect(() => {
        if (id) {
            buscarEventoPorId()
        }
    }, [id])

    async function buscarEventoPorId() {
        try {
            const response = await axios.get(
                `http://localhost:8080/eventos/${id}`
            )

            setNome(response.data.nome)
            setDescricao(response.data.descricao)
            setHorario(response.data.horario)
            setData(response.data.data)
            setLocal(response.data.local)
            setTipo(response.data.tipo)
        } catch (error) {
            console.error('Erro ao buscar evento:', error)
            alert('Não foi possível carregar os dados do evento. Verifique o servidor.')
        }
    }

    async function salvarEvento() {
        if (!nome || !data) {
            alert('Nome e data são obrigatórios.')
            return
        }

        const evento = {
            nome,
            descricao,
            horario,
            data,
            local,
            tipo
        }

        try {
            if (id) {
                await axios.put(
                    `http://localhost:8080/eventos/${id}`,
                    evento
                )
                alert('Evento atualizado com sucesso!')
            } else {
                await axios.post(
                    'http://localhost:8080/eventos',
                    evento
                )
                alert('Evento cadastrado com sucesso!')
            }
            navigate('/eventos')
        } catch (error: any) {
            console.error('Erro ao salvar evento:', error)
            if (error.response && error.response.data) {
                alert('Erro: ' + JSON.stringify(error.response.data))
            } else {
                alert('Não foi possível salvar o evento. Verifique o servidor e o console.')
            }
        }
    }

    return (
        <div className="alunos-pagina">

            <div className="alunos-container">

                <div className="alunos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Evento' : 'Cadastro de Evento'}
                        </h1>

                        <p>
                            Preencha os dados do evento abaixo
                        </p>
                    </div>

                    <button
                        className="alunos-botao-voltar"
                        onClick={() => navigate('/eventos')}
                    >
                        Consultar eventos
                    </button>

                </div>

                <div className="alunos-form-card alunos-form-centralizado">

                    <h2>
                        {id ? 'Alterar evento' : 'Novo evento'}
                    </h2>

                    <form
                        className="alunos-formulario"
                        onSubmit={(e) => {
                            e.preventDefault()
                            salvarEvento()
                        }}
                    >

                        <input
                            type="text"
                            placeholder="Nome do evento"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Descrição"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Local"
                            value={local}
                            onChange={(e) => setLocal(e.target.value)}
                        />

                        <input
                            type="date"
                            value={data}
                            onChange={(e) => setData(e.target.value)}
                        />

                        <input
                            type="time"
                            value={horario}
                            onChange={(e) => setHorario(e.target.value)}
                        />

                        <select
                            value={tipo}
                            onChange={(e) => setTipo(e.target.value)}
                        >
                            <option value="Palestra">Palestra</option>
                            <option value="Workshop">Workshop</option>
                            <option value="Campeonato">Campeonato</option>
                            <option value="Feira">Feira</option>
                            <option value="Outro">Outro</option>
                        </select>

                        <button
                            type="submit"
                            className="alunos-botao-salvar"
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar evento'}
                        </button>

                        <button
                            type="button"
                            className="alunos-botao-cancelar"
                            onClick={() => navigate('/logado')}
                        >
                            Voltar ao painel
                        </button>

                    </form>

                </div>

            </div>

        </div>
    )
}

export default CadastroEvento
