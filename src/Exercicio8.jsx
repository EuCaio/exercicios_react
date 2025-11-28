import React from 'react';
import styles from './Exercicio8.module.css';

// Exercício 8 — Estilização em React
// Crie dois arquivos: Exercicio8.jsx e Exercicio8.module.css
// Demonstre: uso de CSS Module, uso de className, estilização básica

const Exercicio8 = () => {
    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Exercício 8: CSS Modules</h3>
            <p className={styles.description}>
                Este componente está estilizado usando CSS Modules.
                As classes são escopadas localmente para evitar conflitos.
            </p>
        </div>
    );
};

export default Exercicio8;
