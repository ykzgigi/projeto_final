'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import api from '../lib/api';

interface ProdutoForm {
  id_prod?: number;
  nome: string;
  tipo_pele: string;
  uso: string;
  fragrancia: string;
  finalidade: string;
  composicao_principal: string;
  area_aplicacao: string;
}

export function useFormularioProduto(id?: string) {
  const router = useRouter();

  const [form, setForm] = useState<ProdutoForm>({
    nome: '',
    tipo_pele: '',
    uso: '',
    fragrancia: '',
    finalidade: '',
    composicao_principal: '',
    area_aplicacao: '',
  });

  const isEditMode = Boolean(id);

  // 🔥 Carregar produto quando estiver editando
  useEffect(() => {
    if (isEditMode) {
      api.get(`/produtos/${id}`)
        .then(response => setForm(response.data))
        .catch(() => {
          Swal.fire('Erro', 'Produto não encontrado', 'error').then(() => {
            router.push('/produto');
          });
        });
    }
  }, [id, isEditMode, router]);

  // 🔥 Atualiza qualquer campo do formulário
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    router.push('/produto');
  };

  // 🔥 Envio de cadastro/edição
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const method = isEditMode ? 'put' : 'post';
    const url = isEditMode ? `/produto/${id}` : '/produto/';
    const successMessage = `Produto ${isEditMode ? 'atualizado' : 'cadastrado'} com sucesso!`;

    api[method](url, form)
      .then(() => Swal.fire('Sucesso', successMessage, 'success'))
      .then(() => router.push('/produtos'))
      .catch(error => {
        console.error("Falha ao salvar o produto:", error);
        Swal.fire('Erro', 'Não foi possível salvar o produto.', 'error');
      });
  };

  return {
    form,
    isEditMode,
    handleChange,
    handleSubmit,
    handleCancel
  };
}
