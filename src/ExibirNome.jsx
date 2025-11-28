import React from 'react';

// Exercício 6 — Lifting State Up
// ExibirNome.jsx : recebe prop nome , exibe: “Olá, nome!”

const ExibirNome = ({ nome }) => {
    return (
        <div>
            <h3>Olá, {nome || 'Visitante'}!</h3>
        </div>
    );
};

export default ExibirNome;
