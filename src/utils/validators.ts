/**
 * Remove caracteres não numéricos
 */
export const removeNonDigits = (value: string): string => {
  return value.replace(/\D/g, '');
};

/**
 * Valida CNPJ
 */
export const isValidCNPJ = (cnpj: string): boolean => {
  const cleaned = removeNonDigits(cnpj);
  
  // CNPJ deve ter 14 dígitos
  if (cleaned.length !== 14) return false;
  
  // Rejeita CNPJs com todos os dígitos iguais
  if (/^(\d)\1+$/.test(cleaned)) return false;
  
  // Validação dos dígitos verificadores
  const calcDigit = (base: string): number => {
    const weights = base.length === 12 
      ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
      : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    
    const sum = base
      .split('')
      .reduce((acc, digit, i) => acc + parseInt(digit) * weights[i], 0);
    
    const remainder = sum % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };
  
  const base = cleaned.slice(0, 12);
  const digit1 = calcDigit(base);
  const digit2 = calcDigit(base + digit1);
  
  return cleaned === base + digit1 + digit2;
};

/**
 * Valida email
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Valida telefone brasileiro (formato: 5511999999999)
 */
export const isValidBrazilianPhone = (phone: string): boolean => {
  const cleaned = removeNonDigits(phone);
  
  // Deve começar com 55 (código do Brasil)
  if (!cleaned.startsWith('55')) {
    return false;
  }
  
  // Deve ter 12 ou 13 dígitos (55 + DDD + 8 ou 9 dígitos)
  if (cleaned.length !== 12 && cleaned.length !== 13) {
    return false;
  }

  // DDD válido (11 a 99)
  const ddd = parseInt(cleaned.slice(2, 4));
  if (ddd < 11 || ddd > 99) {
    return false;
  }

  return true;
};

/**
 * Formata CNPJ para exibição (00.000.000/0000-00)
 */
export const formatCNPJ = (cnpj: string): string => {
  const cleaned = removeNonDigits(cnpj);
  return cleaned.replace(
    /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
    '$1.$2.$3/$4-$5'
  );
};

/**
 * Formata telefone para exibição (+55 11 99999-9999)
 */
export const formatPhone = (phone: string): string => {
  const cleaned = removeNonDigits(phone);
  const match = cleaned.match(/^55(\d{2})(\d{4,5})(\d{4})$/);

  if (!match) {
    return phone;
  }

  return `+55 ${match[1]} ${match[2]}-${match[3]}`;
};