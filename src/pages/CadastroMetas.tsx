import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './CadastroMetas.css'

function CadastroMeta() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [titulo, setTitulo] = useState('')
    const [descricao, setDescricao] = useState('')
    const [categoria, setCategoria] = useState('')
    const [prazo, setPrazo] = useState('')
    const [progresso, setProgresso] = useState('Média')
    const [status, setStatus] = useState('Pendente')

    useEffect(() => {
        if (id) {
            buscarMetaPorId()
        }
    }, [id])

    async function buscarMetaPorId() {
        try {
            const response = await axios.get(
                `http://localhost:8080/metas/${id}`
            )

            setTitulo(response.data.titulo)
            setDescricao(response.data.descricao)
            setCategoria(response.data.categoria)
            setPrazo(response.data.prazo)
            setProgresso(response.data.progresso || response.data.prioridade || 'Média')
            setStatus(response.data.status)
        } catch (error) {
            console.error('Erro ao buscar meta:', error)
            alert('Não foi possível carregar os dados da meta. Verifique o servidor.')
        }
    }

    async function salvarMeta() {
        if (!titulo || !categoria) {
            alert('Título e categoria são obrigatórios.')
            return
        }

        const meta = {
            titulo,
            descricao,
            categoria,
            prazo,
            progresso,
            prioridade: progresso,
            status
        }

        try {
            if (id) {
                await axios.put(
                    `http://localhost:8080/metas/${id}`,
                    meta
                )
                alert('Meta atualizada com sucesso!')
            } else {
                await axios.post(
                    'http://localhost:8080/metas',
                    meta
                )
                alert('Meta cadastrada com sucesso!')
            }
            navigate('/metas')
        } catch (error: any) {
            console.error('Erro ao salvar meta:', error)
            if (error.response && error.response.data) {
                alert('Erro: ' + JSON.stringify(error.response.data))
            } else {
                alert('Não foi possível salvar a meta. Verifique o servidor e o console.')
            }
        }
    }

    return (
        <div className="alunos-pagina">

            <div className="alunos-container">

                <div className="alunos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Meta' : 'Cadastro de Meta'}
                        </h1>
                        <p>
                            Preencha os dados da meta abaixo
                        </p>
                    </div>

                    <button
                        className="alunos-botao-voltar"
                        onClick={() => navigate('/metas')}
                    >
                        Consultar metas
                    </button>

                </div>

                <div className="alunos-form-card alunos-form-centralizado">

                    <h2>
                        {id ? 'Alterar meta' : 'Nova meta'}
                    </h2>

                    <div className="alunos-formulario">

                        <input
                            type="text"
                            placeholder="Título da meta"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Descrição"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                        />

                        <select
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                        >
                            <option value="">Selecione a categoria</option>
                            <option value="Estudo">Estudo</option>
                            <option value="Saúde">Saúde</option>
                            <option value="Trabalho">Trabalho</option>
                            <option value="Financeiro">Financeiro</option>
                            <option value="Outro">Outro</option>
                        </select>
                        <input
                            type="date"
                            value={prazo}
                            onChange={(e) => setPrazo(e.target.value)}
                        />

                        <select
                            value={progresso}
                            onChange={(e) => setProgresso(e.target.value)}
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
                            onClick={salvarMeta}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar meta'}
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

export default CadastroMeta
