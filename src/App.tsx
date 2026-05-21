import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Logado from './pages/Logado'

import CadastroAluno from './pages/CadastroAlunos'
import ConsultaAlunos from './pages/ConsultaAlunos'
import ConsultaTarefas from './pages/ConsultaTarefas'
import CadastroTarefas from './pages/CadastroTarefas'
import ConsultarMetas from './pages/ConsultarMetas'
import CadastroMetas from './pages/CadastroMetas'
import ConsultarCursos from './pages/ConsultarCursos'
import CadastroCursos from './pages/CadastroCursos'
import ConsultarEventos from './pages/ConsultarEventos'
import CadastroEventos from './pages/CadastroEventos'
import ConsultarHobbies from './pages/ConsultarHobbies'
import CadastroHobbies from './pages/CadastroHobbies'
import ConsultarConquistas from './pages/ConsultarConquistas'
import CadastroConquistas from './pages/CadastroConquistas'


function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/cadastro"
          element={<Cadastro />}
        />

        <Route
          path="/logado"
          element={<Logado />}
        />

        <Route
          path="/alunos/cadastro"
          element={<CadastroAluno />}
        />

        <Route
          path="/alunos/consulta"
          element={<ConsultaAlunos />}
        />

        <Route
          path="/tarefas"
          element={<ConsultaTarefas />}
        />

        <Route
          path="/tarefas/cadastro"
          element={<CadastroTarefas />}
        />

        <Route
          path="/tarefas/editar/:id"
          element={<CadastroTarefas />}
        />

        <Route
          path="/metas"
          element={<ConsultarMetas />}
        />

        <Route
          path="/metas/cadastro"
          element={<CadastroMetas />}
        />

        <Route
          path="/metas/editar/:id"
          element={<CadastroMetas />}
        />

        <Route
          path="/cursos"
          element={<ConsultarCursos />}
        />

        <Route
          path="/cursos/cadastro"
          element={<CadastroCursos />}
        />

        <Route
          path="/cursos/editar/:id"
          element={<CadastroCursos />}
        />

        <Route
          path="/eventos"
          element={<ConsultarEventos />}
        />

        <Route
          path="/eventos/cadastro"
          element={<CadastroEventos />}
        />

        <Route
          path="/eventos/editar/:id"
          element={<CadastroEventos />}
        />

        <Route
          path="/alunos/editar/:id"
          element={<CadastroAluno />}
        />

        <Route
          path="/hobbies"
          element={<ConsultarHobbies />}
        />

        <Route
          path="/hobbies/cadastro"
          element={<CadastroHobbies />}
        />

        <Route
          path="/hobbies/editar/:id"
          element={<CadastroHobbies />}
        />

        <Route
          path="/conquistas"
          element={<ConsultarConquistas />}
        />

        <Route
          path="/conquistas/cadastro"
          element={<CadastroConquistas />}
        />

        <Route
          path="/conquistas/editar/:id"
          element={<CadastroConquistas />}
        />

      </Routes>

    </BrowserRouter>
  )
  
} 

export default App