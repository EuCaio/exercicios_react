import React, { useState } from 'react';

// Exercício 7 — Lista de Tarefas
// Crie ListaTarefas.jsx com:
// input controlado
// botão “Adicionar”
// array de tarefas no estado
// renderização dinâmica usando .map()

const ListaTarefas = () => {
    const [tarefa, setTarefa] = useState('');
    const [listaTarefas, setListaTarefas] = useState([]);

    const adicionarTarefa = () => {
        if (tarefa.trim() !== '') {
            setListaTarefas([...listaTarefas, tarefa]);
            setTarefa(''); // Limpar input
        }
    };

    return (
        <div style={{ textAlign: 'center' }}>
            <h3>Lista de Tarefas</h3>
            <div style={{ marginBottom: '10px' }}>
                <input
                    type="text"
                    value={tarefa}
                    onChange={(e) => setTarefa(e.target.value)}
                    placeholder="Nova tarefa"
                    style={{ padding: '5px', marginRight: '5px' }}
                />
                <button onClick={adicionarTarefa}>Adicionar</button>
            </div>
            <ul style={{ listStyleType: 'none', padding: 0 }}>
                {listaTarefas.map((item, index) => (
                    <li key={index} style={{ padding: '5px', borderBottom: '1px solid #eee' }}>
                        {item}
                    </li>
                ))}
            </ul>
            {listaTarefas.length === 0 && <p style={{ color: '#888' }}>Nenhuma tarefa adicionada.</p>}
        </div>
    );
};

export default ListaTarefas;
