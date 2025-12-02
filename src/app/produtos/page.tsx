'use client';

import NavBar from '../components/navBar';
import { withAuth } from '../components/withAuth';
import { useProdutos } from '../hooks/useProdutos';
import "./Produtos.css";

function PaginaProdutos() {
  const { produtos, handleDelete, handleAdd, handleEdit } = useProdutos();

  return (
    <section>
      <NavBar texto={"Produtos"} />
      <div className="container mx-auto p-4">
        <div className='titulo'>
        <h1>CADASTRO DE PRODUTOS</h1>
      </div>
        <div className="mais">
          <button onClick={handleAdd} className="bg-blue-500 text-black rounded-full w-12 h-12 text-2xl">+</button>
        </div>
        <div className='cont-tabela'>
          <table className="bg-white shadow-md rounded-lg overflow-x-auto">
            <thead className="bg-white">
              <tr>
                <th className="py-3 px-4 text-left">Nome</th>
                <th className="py-3 px-4 text-left">Tipo_pele</th>
                <th className="py-3 px-4 text-left">Uso</th>
                <th className="py-3 px-4 text-right">Fragrancia</th>
                <th className="py-3 px-4 text-right">Finalidade</th>
                <th className="py-3 px-4 text-right">Composição Principal</th>
                <th className="py-3 px-4 text-right">Área de Aplicação</th>
                <th className="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((produto) => (
                <tr key={produto.id} className="border-t hover:bg-gray-50">
                  <td className="py-3 px-4">{produto.nome}</td>
                  <td className="py-3 px-4">{produto.tipo_pele}</td>
                  <td className="py-3 px-4">{produto.uso}</td>
                  <td className="py-3 px-4">{produto.fragrancia}</td>
                  <td className="py-3 px-4">{produto.finalidade}</td>
                  <td className="py-3 px-4">{produto.composicao_principal}</td>
                  <td className="py-3 px-4">{produto.area_aplicacao}</td>
                  <td className="py-3 px-4 text-center">
                    <button onClick={() => handleEdit(produto.id)} className="text-blue-500 font-semibold mr-4">Editar</button>
                    <button onClick={() => handleDelete(produto.id)} className="text-pink-500 font-semibold">Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default withAuth(PaginaProdutos);