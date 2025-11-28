import React from 'react';
import Mensagem from './Mensagem';

// Exercício 2 — Uso de Props
// Exercicio2.jsx → importa Mensagem e usa o componente duas vezes com textos diferentes

const Exercicio2 = () => {
    return (
        <div>
            <h3>Exemplo de Props</h3>
            <Mensagem texto="Esta é a primeira mensagem usando props." />
            <Mensagem texto="Esta é a segunda mensagem, reutilizando o componente!" />
        </div>
    );
};

export default Exercicio2;
