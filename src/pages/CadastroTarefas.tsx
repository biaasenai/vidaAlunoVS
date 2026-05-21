import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './CadastroTarefas.css'

function CadastroTarefa() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [titulo, setTitulo] = useState('')
    const [descricao, setDescricao] = useState('')
    const [materia, setMateria] = useState('')
    const [data, setData] = useState('')
    const [prioridade, setPrioridade] = useState('Média')
    const [status, setStatus] = useState('Pendente')

    useEffect(() => {
        if (id) {
            buscarTarefaPorId()
        }
    }, [id])

    async function buscarTarefaPorId() {
        try {
            const response = await axios.get(
                `http://localhost:8080/tarefas/${id}`
            )

            setTitulo(response.data.titulo)
            setDescricao(response.data.descricao)
            setMateria(response.data.materia)
            setData(response.data.data || response.data.prazo || response.data.dataEntrega || '')
            setPrioridade(response.data.prioridade || response.data.progresso || 'Média')
            setStatus(response.data.status)
        } catch (error) {
            console.error('Erro ao buscar tarefa:', error)
            alert('Não foi possível carregar os dados da tarefa. Verifique o servidor.')
        }
    }

    async function salvarTarefa() {
        if (!titulo || !materia) {
            alert('Título e matéria são obrigatórios.')
            return
        }

        const tarefa = {
            titulo,
            descricao,
            materia,
            data,
            prazo: data,
            dataEntrega: data,
            prioridade,
            progresso: prioridade,
            status
        }

        try {
            if (id) {
                await axios.put(
                    `http://localhost:8080/tarefas/${id}`,
                    tarefa
                )

                alert('Tarefa atualizada com sucesso!')
            } else {
                await axios.post(
                    'http://localhost:8080/tarefas',
                    tarefa
                )

                alert('Tarefa cadastrada com sucesso!')
            }

            navigate('/tarefas')
        } catch (error: any) {
            console.error('Erro ao salvar tarefa:', error)
            if (error.response && error.response.data) {
                alert('Erro: ' + JSON.stringify(error.response.data))
            } else {
                alert('Não foi possível salvar a tarefa. Verifique o servidor e o console.')
            }
        }
    }

    return (
        <div className="alunos-pagina">

            <div className="alunos-container">

                <div className="alunos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Tarefa' : 'Cadastro de Tarefa'}
                        </h1>

                        <p>
                            Preencha os dados da tarefa abaixo
                        </p>
                    </div>

                    <button
                        className="alunos-botao-voltar"
                        onClick={() => navigate('/tarefas')}
                    >
                        Consultar tarefas
                    </button>

                </div>

                <div className="alunos-form-card alunos-form-centralizado">

                    <h2>
                        {id ? 'Alterar tarefa' : 'Nova tarefa'}
                    </h2>

                    <div className="alunos-formulario">

                        <input
                            type="text"
                            placeholder="Título da tarefa"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Descrição"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Matéria"
                            value={materia}
                            onChange={(e) => setMateria(e.target.value)}
                        />

                        <input
                            type="date"
                            value={data}
                            onChange={(e) => setData(e.target.value)}
                        />

                        <select
                            value={prioridade}
                            onChange={(e) => setPrioridade(e.target.value)}
                        >
                            <option value="Alta">Alta</option>
                            <option value="Média">Média</option>
                            <option value="Baixa">Baixa</option>
                        </select>

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Pendente">Pendente</option>
                            <option value="Em andamento">Em andamento</option>
                            <option value="Concluída">Concluída</option>
                        </select>

                        <button
                            className="alunos-botao-salvar"
                            onClick={salvarTarefa}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar tarefa'}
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

export default CadastroTarefa
