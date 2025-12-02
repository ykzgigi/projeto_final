"use client";

import './Registro.css';
import { useRegistro } from '../hooks/useRegistro';

export default function Home() {
  const { form, handleChange, handleRegister } = useRegistro();

  return (
    <section>
      <div className="imagem">
        <img src="../login/login.png" alt="" />
      </div>
      <div className="formulario">
        <form onSubmit={handleRegister}>
          <div className='voltar'>
            <a href="/login1"><p>&lt; voltar</p></a>
          </div>
          <div className="logoTexto">
            <h2>Cadastro de Usuário</h2>
          </div>

          <label htmlFor="name">Nome</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="digite seu nome"
            value={form.name}
            onChange={handleChange}
          />

          <label htmlFor="username">Usuário</label>
          <input
            id="username"
            type="text"
            name="username"
            placeholder="digite seu usuario"
            value={form.username}
            onChange={handleChange}
          />

          <label htmlFor="password">Senha</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="digite sua senha"
            value={form.password}
            onChange={handleChange}
          />

          <button type="submit">cadastrar</button>
          <a href="/login1"> já tem conta? entre</a>
        </form>
      </div>
    </section>
  );
}