import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './CadastroCursos.css'

function CadastroCurso() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [titulo, setTitulo] = useState('')
    const [instituicao, setInstituicao] = useState('')
    const [descricao, setDescricao] = useState('')
    const [duracao, setDuracao] = useState('')
    const [categoria, setCategoria] = useState('')
    const [nivel, setNivel] = useState('')
    const [status, setStatus] = useState('Ativo')

    useEffect(() => {
        if (id) {
            buscarCursoPorId()
        }
    }, [id])

    async function buscarCursoPorId() {
        try {
            const response = await axios.get(
                `http://localhost:8080/cursos/${id}`
            )

            setTitulo(response.data.titulo)
            setInstituicao(response.data.instituicao)
            setDescricao(response.data.descricao)
            setDuracao(response.data.duracao || response.data.cargaHoraria || '')
            setCategoria(response.data.categoria || response.data.area || '')
            setNivel(response.data.nivel || '')
            setStatus(response.data.status)
        } catch (error) {
            console.error('Erro ao buscar curso:', error)
            alert('Não foi possível carregar os dados do curso. Verifique o servidor.')
        }
    }

    async function salvarCurso() {
        if (!titulo || !instituicao) {
            alert('Título e instituição são obrigatórios.')
            return
        }

        const curso = {
            titulo,
            nome: titulo,
            instituicao,
            descricao,
            duracao,
            cargaHoraria: duracao,
            categoria,
            area: categoria,
            nivel,
            status
        }

        try {
            if (id) {
                await axios.put(
                    `http://localhost:8080/cursos/${id}`,
                    curso
                )
                alert('Curso atualizado com sucesso!')
            } else {
                await axios.post(
                    'http://localhost:8080/cursos',
                    curso
                )
                alert('Curso cadastrado com sucesso!')
            }
            navigate('/cursos')
        } catch (error: any) {
            console.error('Erro ao salvar curso:', error)
            if (error.response && error.response.data) {
                alert('Erro: ' + JSON.stringify(error.response.data))
            } else {
                alert('Não foi possível salvar o curso. Verifique o servidor e o console.')
            }
        }
    }

    return (
        <div className="alunos-pagina">

            <div className="alunos-container">

                <div className="alunos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Curso' : 'Cadastro de Curso'}
                        </h1>

                        <p>
                            Preencha os dados do curso abaixo
                        </p>
                    </div>

                    <button
                        className="alunos-botao-voltar"
                        onClick={() => navigate('/cursos')}
                    >
                        Consultar cursos
                    </button>

                </div>

                <div className="alunos-form-card alunos-form-centralizado">

                    <h2>
                        {id ? 'Alterar curso' : 'Novo curso'}
                    </h2>

                    <div className="alunos-formulario">

                        <input
                            type="text"
                            placeholder="Título do curso"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Instituição"
                            value={instituicao}
                            onChange={(e) => setInstituicao(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Descrição"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Carga Horária"
                            value={duracao}
                            onChange={(e) => setDuracao(e.target.value)}
                        />

                        <select
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                        >
                            <option value="">Selecione a área</option>
                            <option value="Programação">Programação</option>
                            <option value="Redes">Redes</option>
                            <option value="Banco de Dados">Banco de Dados</option>
                            <option value="Design">Design</option>
                            <option value="Outro">Outro</option>
                        </select>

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
                            <option value="Ativo">Ativo</option>
                            <option value="Concluído">Concluído</option>
                            <option value="Pausado">Pausado</option>
                        </select>

                        <button
                            className="alunos-botao-salvar"
                            onClick={salvarCurso}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar curso'}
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

export default CadastroCurso
