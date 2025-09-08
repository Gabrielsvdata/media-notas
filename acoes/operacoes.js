export const somar = (num1, num2, num3, num4) => num1 + num2 + num3 + num4;
export const subtrair = (num1, num2, num3, num4) => num1 - num2 - num3 - num4;
export const multiplicar = (num1, num2, num3, num4) => num1 * num2 * num3 * num4;
export const dividir = (num1, num2, num3, num4) => {
  if (num2 === 0 || num3 === 0 || num4 === 0) {
    return 'Erro: Divisão por zero';
  }
  return num1 / num2 / num3 / num4;
};
