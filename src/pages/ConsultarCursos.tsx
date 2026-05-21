import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

import './ConsultarCursos.css'

function ConsultarCursos() {

    const navigate = useNavigate()

    const [cursos, setCursos] = useState<any[]>([])

    useEffect(() => {
        buscarCursos()
    }, [])

    async function buscarCursos() {
        try {
            const response = await axios.get(
                'http://localhost:8080/cursos'
            )

            const data = response.data

            if (Array.isArray(data)) {
                setCursos(data)
            } else if (data?.content && Array.isArray(data.content)) {
                setCursos(data.content)
            } else if (data?.cursos && Array.isArray(data.cursos)) {
                setCursos(data.cursos)
            } else {
                setCursos([])
                console.warn('Formato de dados inesperado em /cursos:', data)
            }
        } catch (error) {
            console.error('Erro ao buscar cursos:', error)
            alert('Não foi possível carregar os cursos. Verifique o servidor.')
            setCursos([])
        }
    }

    async function excluirCurso(id: number) {

        const confirmar = confirm('Deseja realmente excluir este curso?')

        if (confirmar) {
            await axios.delete(
                `http://localhost:8080/cursos/${id}`
            )

            alert('Curso excluído com sucesso!')
            buscarCursos()
        }
    }

    function editarCurso(id: number) {
        navigate(`/cursos/editar/${id}`)
    }

    return (
        <div className="alunos-pagina">

            <div className="alunos-container">

                <div className="alunos-topo">

                    <div>
                        <h1>Consulta de Cursos</h1>

                        <p>
                            Visualize, edite ou exclua os cursos cadastrados
                        </p>
                    </div>

                    <div className="alunos-topo-botoes">

                        <button
                            className="alunos-botao-novo"
                            onClick={() => navigate('/cursos/cadastro')}
                        >
                            Novo curso
                        </button>

                        <button
                            className="alunos-botao-voltar"
                            onClick={() => navigate('/logado')}
                        >
                            Voltar
                        </button>

                    </div>

                </div>

                <div className="alunos-lista-card">

                    <div className="alunos-lista-topo">

                        <div>
                            <h2>Cursos cadastrados</h2>

                            <p>
                                Total de cursos: {cursos.length}
                            </p>
                        </div>

                    </div>

                    <div className="alunos-tabela-container">

                        <table className="alunos-tabela">

                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>Instituição</th>
                                    <th>Carga Horária</th>
                                    <th>Área</th>
                                    <th>Nível</th>
                                    <th>Status</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>
                                {
                                    cursos.map((curso) => (
                                        <tr key={curso.id ?? curso.titulo ?? curso.instituicao}>
                                            <td>{curso.titulo || curso.nome || curso.title || '-'}</td>
                                            <td>{curso.instituicao || curso.institution || '-'}</td>
                                            <td>{curso.cargaHoraria || curso.duracao || curso.duration || '-'}</td>
                                            <td>{curso.categoria || curso.area || curso.department || '-'}</td>
                                            <td>{curso.nivel || curso.level || '-'}</td>
                                            <td>
                                                <span className="alunos-status">
                                                    {curso.status || '-'}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="alunos-acoes">
                                                    <button
                                                        className="alunos-botao-editar"
                                                        onClick={() => editarCurso(curso.id)}
                                                    >
                                                        Editar
                                                    </button>
                                                    <button
                                                        className="alunos-botao-excluir"
                                                        onClick={() => excluirCurso(curso.id)}
                                                    >
                                                        Excluir
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default ConsultarCursos
