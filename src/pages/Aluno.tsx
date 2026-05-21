import './Aluno.css'

function Aluno() {
	return (
		<div className="alunos-pagina">

			<div className="alunos-container">

				<div className="alunos-topo">

					<div>
						<h1>Aluno</h1>

						<p>
							Detalhes do aluno
						</p>
					</div>

					<div className="alunos-topo-botoes">

						<button className="alunos-botao-voltar">
							Voltar
						</button>

						<button className="alunos-botao-novo">
							Editar
						</button>

					</div>

				</div>

				<div className="alunos-form-card alunos-form-centralizado">

					<h2>Informações do aluno</h2>

					<div className="alunos-formulario">

						<input placeholder="Nome do aluno" />

						<input type="number" placeholder="Idade" />

						<input type="email" placeholder="Email" />

						<input placeholder="Telefone" />

						<input placeholder="Turma" />

						<select>
							<option value="Ativo">Ativo</option>
							<option value="Inativo">Inativo</option>
							<option value="Transferido">Transferido</option>
						</select>

						<button className="alunos-botao-salvar">Salvar</button>

						<button className="alunos-botao-cancelar">Cancelar</button>

					</div>

				</div>

			</div>

		</div>
	)
}

export default Aluno

