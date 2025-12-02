'use client';

import { withAuth } from '@/app/components/withAuth';
import NavBar from '../components/navBar';
import { useState, useEffect } from 'react';
import "./Dashboard.css";

function Dashboard() {
    const [userName, setUserName] = useState('');

    useEffect(() => {
        const name = localStorage.getItem('userName');
        if (name) {
            setUserName(name);
        }
    }, []);

    return (
        <>
            <NavBar texto='Dashboard' />
            <section>
                {userName && <h1 className="text-4xl font-bold m-6 text-center text-gray-700">Seja Bem-vindo, {userName}!</h1>}
            </section>

            <section className="container">
        <div className="card">
          <img src="dashboard/prods.png" alt="produtos" className="foto" />
          <a href="/produtos" className="botao">Produtos</a>
        </div>

        <div className="card">
          <img src="/contatos.jpg" alt="contatos" className="foto" />
          <a href="/contatos" className="botao">Contatos</a>
        </div>
      </section>
        </>
    )
}

// Protege a página do Dashboard com o HOC de autenticação
export default withAuth(Dashboard);