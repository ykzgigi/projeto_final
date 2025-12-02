'use client';

import { useFormularioProduto } from '../hooks/useFormularioProduto';

export default function FormularioProduto({ id }: { id?: string }) {
  const { form, isEditMode, handleChange, handleSubmit, handleCancel } = useFormularioProduto(id);

  return (
    <div className="container mx-auto p-4 max-w-lg">
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">
          {isEditMode ? 'Editar Produto' : 'Cadastrar Produto'}
        </h1>

        {/* NOME */}
        <div className="mb-4">
          <label htmlFor="nome">Nome</label>
          <input
            type="text"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        {/* TIPO DE PELE */}
        <div className="mb-4">
          <label htmlFor="tipo_pele">Tipo de pele</label>
          <textarea
            name="tipo_pele"
            value={form.tipo_pele}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        {/* USO */}
        <div className="mb-4">
          <label htmlFor="uso">Uso</label>
          <textarea
            name="uso"
            value={form.uso}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        {/* FRAGRÂNCIA */}
        <div className="mb-4">
          <label htmlFor="fragrancia">Fragrância</label>
          <textarea
            name="fragrancia"
            value={form.fragrancia}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        {/* FINALIDADE */}
        <div className="mb-4">
          <label htmlFor="finalidade">Finalidade</label>
          <textarea
            name="finalidade"
            value={form.finalidade}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        {/* COMPOSIÇÃO PRINCIPAL */}
        <div className="mb-4">
          <label htmlFor="composicao_principal">Composição principal</label>
          <textarea
            name="composicao_principal"
            value={form.composicao_principal}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        {/* ÁREA DE APLICAÇÃO */}
        <div className="mb-4">
          <label htmlFor="area_aplicacao">Área de aplicação</label>
          <textarea
            name="area_aplicacao"
            value={form.area_aplicacao}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        {/* BOTÕES */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={handleCancel}
            className="bg-gray-200 py-2 px-4 rounded"
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded"
          >
            {isEditMode ? 'Atualizar' : 'Salvar'}
          </button>
        </div>
      </form>
    </div>
  );
}
