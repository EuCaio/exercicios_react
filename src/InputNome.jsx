import React from 'react';

// Exercício 6 — Lifting State Up
// InputNome.jsx : input controlado, chama função enviada por props ao mudar texto

const InputNome = ({ nome, setNome }) => {
    return (
        <div style={{ marginBottom: '10px' }}>
            <label htmlFor="nomeInput" style={{ marginRight: '10px' }}>Digite seu nome:</label>
            <input
                id="nomeInput"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome aqui"
                style={{ padding: '5px' }}
            />
        </div>
    );
};

export default InputNome;
