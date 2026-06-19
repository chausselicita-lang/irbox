// src/lib/storage.js
import { supabase } from './supabase';

const BUCKET = 'documentos-ir';

export async function uploadDocumento(file, path) {
  const { data, error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { upsert: false });

  if (error) throw error;
  return data;
}

export async function getUrlDocumento(path) {
  const { data } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(path, 3600);

  return data?.signedUrl ?? null;
}

export async function deleteDocumento(path) {
  const { error } = await supabase.storage
    .from(BUCKET)
    .remove([path]);

  if (error) throw error;
}

export function buildStoragePath(contadorId, clienteId, nomeArquivo) {
  return `${contadorId}/${clienteId}/${Date.now()}_${nomeArquivo}`;
}

export function getTipoArquivo(file) {
  if (file.type === 'application/pdf') return 'pdf';
  if (file.type.startsWith('image/')) return 'imagem';
  return 'outro';
}
