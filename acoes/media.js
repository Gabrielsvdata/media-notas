export const calcularMedia = (nota1, nota2, nota3) => {
  const media = (nota1 + nota2 + nota3) / 3;
  const status = media >= 6 ? 'Aprovado' : 'Reprovado';
  return { media, status };
};
