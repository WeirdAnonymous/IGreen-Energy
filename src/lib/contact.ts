export const licenseeWhatsApp = "5551984394480";
export function whatsappUrl(connection?: string) {
  const text = connection
    ? `Olá! Gostaria de entender melhor a Conexão ${connection} da iGreen.`
    : "Olá! Vim pelo site e gostaria de falar sobre as Conexões iGreen.";
  return `https://wa.me/${licenseeWhatsApp}?text=${encodeURIComponent(text)}`;
}

export function whatsappTextUrl(text: string) {
  return `https://wa.me/${licenseeWhatsApp}?text=${encodeURIComponent(text)}`;
}
