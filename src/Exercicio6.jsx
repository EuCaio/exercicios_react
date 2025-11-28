import React, { useState } from 'react';
import InputNome from './InputNome';
import ExibirNome from './ExibirNome';

// Exercício 6 — Lifting State Up
// Exercicio6.jsx : mantém estado nome , envia o valor e o setter para os componentes filhos

const Exercicio6 = () => {
    const [nome, setNome] = useState('');

    return (
        <div style={{ textAlign: 'center' }}>
            <h2>Exercício 6: Lifting State Up</h2>
            <InputNome nome={nome} setNome={setNome} />
            <ExibirNome nome={nome} />
        </div>
    );
};

export default Exercicio6;
