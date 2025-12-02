"use client";

import './Login1.css';
import { useLogin } from '../hooks/useLogin';
import { navigate } from 'next/dist/client/components/segment-cache-impl/navigation';

export default function Home() {
  const { form, handleChange, handleLogin } = useLogin();

  return (
    <section>
      <div className="imagem">
        <img src="../login/login.png" alt="" />
      </div>
      <div className="formulario">
        <form onSubmit={handleLogin}>
          <div className='voltar'>
            <a href="/"><p>&lt; voltar</p></a>
          </div>
          <div className="logoTexto">
            <h2>Sistema de Login </h2>
          </div>
          <label htmlFor="username">Usuarios</label>
          <input
            id="username"
            type="text"
            name="username"
            placeholder="digite seu usuario"
            value={form.username}
            onChange={handleChange}
          />

          <label htmlFor="password">senha</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="digite sua senha"
            value={form.password}
            onChange={handleChange}
          />

          <button type="submit">entrar</button>
          <a href="/registro"> nao tem uma conta? cadastre-se</a>
        </form>
      </div>
    </section>
  );
}