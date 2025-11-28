
import Exercicio1 from './Exercicio1'
import Exercicio2 from './Exercicio2'
import Contador from './Contador'
import Formulario from './Formulario'
import Timer from './Timer'
import Exercicio6 from './Exercicio6'
import ListaTarefas from './ListaTarefas'
import Exercicio8 from './Exercicio8'

function App() {
    return (
        <div style={{ padding: '20px' }}>
            <h1>Exercícios de React</h1>

            <div className="exercise-container" style={{ border: '2px solid #646cff', padding: '20px', marginTop: '20px', borderRadius: '8px' }}>
                <h2>Exercício 1</h2>
                <Exercicio1 />
            </div>

            <div className="exercise-container" style={{ border: '2px solid #646cff', padding: '20px', marginTop: '20px', borderRadius: '8px' }}>
                <h2>Exercício 2</h2>
                <Exercicio2 />
            </div>

            <div className="exercise-container" style={{ border: '2px solid #646cff', padding: '20px', marginTop: '20px', borderRadius: '8px' }}>
                <h2>Exercício 3</h2>
                <Contador />
            </div>

            <div className="exercise-container" style={{ border: '2px solid #646cff', padding: '20px', marginTop: '20px', borderRadius: '8px' }}>
                <h2>Exercício 4</h2>
                <Formulario />
            </div>

            <div className="exercise-container" style={{ border: '2px solid #646cff', padding: '20px', marginTop: '20px', borderRadius: '8px' }}>
                <h2>Exercício 5</h2>
                <Timer />
            </div>

            <div className="exercise-container" style={{ border: '2px solid #646cff', padding: '20px', marginTop: '20px', borderRadius: '8px' }}>
                <Exercicio6 />
            </div>

            <div className="exercise-container" style={{ border: '2px solid #646cff', padding: '20px', marginTop: '20px', borderRadius: '8px' }}>
                <ListaTarefas />
            </div>

            <Exercicio8 />
        </div>
    )
}

export default App
