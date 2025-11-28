import React, { useState } from 'react';

// Exercício 4 — Formulário Controlado
// Crie Formulario.jsx com:
// um input controlado usando useState
// um botão que, ao clicar, mostra o valor digitado no console

const Formulario = () => {
    const [texto, setTexto] = useState('');

    const handleClick = () => {
        console.log('Valor digitado:', texto);
        alert(`Valor digitado: ${texto} (Veja também no console)`);
    };

    return (
        <div style={{ textAlign: 'center' }}>
            <h3>Formulário Controlado</h3>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', alignItems: 'center' }}>
                <input
                    type="text"
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    placeholder="Digite algo..."
                    style={{ padding: '8px' }}
                />
                <button onClick={handleClick}>Enviar</button>
            </div>
            <p>Digitando: {texto}</p>
        </div>
    );
};

export default Formulario;
