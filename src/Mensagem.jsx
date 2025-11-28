import React from 'react';

// Exercício 2 — Uso de Props
// Mensagem.jsx → recebe uma prop texto e exibe dentro de <p>

const Mensagem = ({ texto }) => {
    return (
        <p>{texto}</p>
    );
};

export default Mensagem;
