import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './CadastroConquistas.css'

function CadastroConquista() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [titulo, setTitulo] = useState('')
    const [descricao, setDescricao] = useState('')
    const [dataConquista, setDataConquista] = useState('')
    const [categoria, setCategoria] = useState('')
    const [pontuacao, setPontuacao] = useState('')
    const [nivel, setNivel] = useState('')
    const [status, setStatus] = useState('Pendente')

    useEffect(() => {
        if (id) {
            buscarConquistaPorId()
        }
    }, [id])

    async function buscarConquistaPorId() {
        try {
            const response = await axios.get(
                `http://localhost:8080/conquistas/${id}`
            )

            setTitulo(response.data.titulo)
            setDescricao(response.data.descricao)
            setDataConquista(response.data.dataConquista || response.data.data || '')
            setCategoria(response.data.categoria)
            setPontuacao(String(response.data.pontuacao || ''))
            setNivel(response.data.nivel)
            setStatus(response.data.status)
        } catch (error) {
            console.error('Erro ao buscar conquista:', error)
            alert('Não foi possível carregar os dados da conquista. Verifique o servidor.')
        }
    }

    async function salvarConquista() {
        if (!titulo || !categoria) {
            alert('Título e categoria são obrigatórios.')
            return
        }

        const conquista = {
            titulo,
            descricao,
            dataConquista,
            categoria,
            pontuacao: Number(pontuacao) || 0,
            nivel,
            status: status || 'Pendente'
        }

        try {
            if (id) {
                await axios.put(
                    `http://localhost:8080/conquistas/${id}`,
                    conquista
                )
                alert('Conquista atualizada com sucesso!')
            } else {
                await axios.post(
                    'http://localhost:8080/conquistas',
                    conquista
                )
                alert('Conquista cadastrada com sucesso!')
            }
            navigate('/conquistas')
        } catch (error: any) {
            console.error('Erro ao salvar conquista:', error)
            if (error.response && error.response.data) {
                alert('Erro: ' + JSON.stringify(error.response.data))
            } else {
                alert('Não foi possível salvar a conquista. Verifique o servidor e o console.')
            }
        }
    }

    return (
        <div className="alunos-pagina">
            <div className="alunos-container">
                <div className="alunos-topo">
                    <div>
                        <h1>
                            {id ? 'Editar Conquista' : 'Cadastro de Conquista'}
                        </h1>
                        <p>
                            Preencha os dados da conquista abaixo
                        </p>
                    </div>
                    <button
                        className="alunos-botao-voltar"
                        onClick={() => navigate('/conquistas')}
                    >
                        Consultar conquistas
                    </button>
                </div>
                <div className="alunos-form-card alunos-form-centralizado">
                    <h2>
                        {id ? 'Alterar conquista' : 'Nova conquista'}
                    </h2>
                    <div className="alunos-formulario">
                        <input
                            type="text"
                            placeholder="Título da conquista"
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
                            type="date"
                            value={dataConquista}
                            onChange={(e) => setDataConquista(e.target.value)}
                        />
                        <select
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                        >
                            <option value="">Selecione a categoria</option>
                            <option value="Acadêmica">Acadêmica</option>
                            <option value="Esportiva">Esportiva</option>
                            <option value="Profissional">Profissional</option>
                            <option value="Pessoal">Pessoal</option>
                            <option value="Outro">Outro</option>
                        </select>
                        <input
                            type="number"
                            placeholder="Pontuação"
                            value={pontuacao}
                            onChange={(e) => setPontuacao(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Nível"
                            value={nivel}
                            onChange={(e) => setNivel(e.target.value)}
                        />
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
                            onClick={salvarConquista}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar conquista'}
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

export default CadastroConquista
