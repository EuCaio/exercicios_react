import React, { useState, useEffect } from 'react';

// Exercício 5 — useEffect com Intervalo
// Crie Timer.jsx contendo:
// estado tempo iniciando em 0
// useEffect para incrementar o tempo a cada 1 segundo
// return do useEffect deve limpar o intervalo
// exibir no JSX: “Tempo: X segundos”

const Timer = () => {
    const [tempo, setTempo] = useState(0);

    useEffect(() => {
        const intervalo = setInterval(() => {
            setTempo((prevTempo) => prevTempo + 1);
        }, 1000);

        // Cleanup function para limpar o intervalo quando o componente for desmontado
        return () => {
            clearInterval(intervalo);
        };
    }, []); // Array de dependências vazio para executar apenas na montagem

    return (
        <div style={{ textAlign: 'center' }}>
            <h3>Timer com useEffect</h3>
            <p>Tempo: {tempo} segundos</p>
        </div>
    );
};

export default Timer;
