export const WHATSAPP_NUMBER = "5511950491400";

export const RESTAURANT = {
  name: "La Bocca",
  address: "Rua São Bento, 21 – Sobreloja",
  addressCity: "Centro Histórico de São Paulo – SP",
  hours: "Segunda a sexta-feira, das 11h às 15h",
  phone: "(11) 3104-4651",
  phoneHref: "tel:+551131044651",
  instagram: "@rest.labocca",
  instagramHref: "https://www.instagram.com/rest.labocca",
};

export function whatsappUrl(message: string): string {
  if (!WHATSAPP_NUMBER) return "#contato";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_DEFAULT_MESSAGE =
  "Olá! Conheci o La Bocca pelo site e gostaria de mais informações.";
export const WHATSAPP_RESERVATION_MESSAGE =
  "Olá! Conheci o La Bocca pelo site e gostaria de mais informações.";
