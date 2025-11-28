import React, { useState } from 'react';

// Exercício 3 — Estado com useState (Contador)
// Crie Contador.jsx com:
// estado numero , começando em 0
// botão +1 (incrementa)
// botão -1 (decrementa)
// exibição do valor no JSX

const Contador = () => {
    const [numero, setNumero] = useState(0);

    return (
        <div style={{ textAlign: 'center' }}>
            <h3>Contador: {numero}</h3>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button onClick={() => setNumero(numero - 1)}>-1</button>
                <button onClick={() => setNumero(numero + 1)}>+1</button>
            </div>
        </div>
    );
};

export default Contador;
