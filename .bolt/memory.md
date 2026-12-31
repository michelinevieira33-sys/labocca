# Project memory

## Product intent & audience

- Institucional, one-page site para o restaurante **La Bocca** (Rua São Bento, 21 – Sobreloja, Centro Histórico de São Paulo – SP).
- Objetivo: apresentar o restaurante, transmitir confiança e facilitar contato/reservas via WhatsApp.
- Público: visitantes locais (almoço, seg–sex, 11h–15h) buscando experiência gastronômica; foco em mobile.
- Escopo explicitamente fechado: sem cardápio, sem preços, sem pedidos/delivery, sem features extras.

## Brand personality & voice

- Sofisticado, acolhedor, tradicional mas moderno; tom profissional sem excessos.
- Textos institucionais curtos e fornecidos pelo cliente; evitar textos genéricos em excesso.
- Copy exata definida pelo cliente para hero ("Uma experiência de sabor que faz a diferença.") e seção "Conheça o La Bocca" — preservar como está.

## Visual design & UX direction

- Paleta: vermelho, dourado/amarelo e tons neutros; elegante e organizada, sem exageros.
- Tipografia serifada elegante para títulos, boa legibilidade para corpo.
- Header fixo: transparente sobre o hero, ganha fundo claro ao rolar; nav âncoras (Início, Sobre nós, Nossa experiência, Galeria, Localização) + botão destacado "Fale pelo WhatsApp".
- Hero em tela cheia com foto gastronômica grande de alta qualidade.
- "Nossa experiência": 5 diferenciais em cartões com ícones (lucide-react) + fotos reais.
- Galeria em mosaico, imagens sem texto sobreposto.
- Seção de contato com dados reais + Google Maps embed (Rua São Bento, 21) e link para o Maps.
- Botão flutuante de WhatsApp em todas as seções, com dica contextual.
- Animações suaves de entrada, hover nas fotos, totalmente responsivo; priorizar carregamento rápido.

## Decisions, constraints & rationale

- WhatsApp oficial configurado (+55 11 95049-1400), centralizado no arquivo de configuração; todos os pontos de contato usam link `wa.me` com número e DDI/DDD em formato só dígitos. Mensagem inicial pré-preenchida: "Olá! Conheci o La Bocca pelo site e gostaria de mais informações."
- Pontos de WhatsApp verificados: header (e menu mobile), hero, botão flutuante, seção de reservas, rodapé. Nenhum deve apontar para outro número.
- Ao atualizar o número, manter design, seções e funcionalidades intactos — o cliente exige não alterar o que já funciona.
- Fotos do Instagram do restaurante inacessíveis no ambiente: usadas fotos gastronômicas reais de stock (buffet, carnes, massas, saladas, ambiente) como placeholder — devem ser trocadas pelas fotos oficiais do cliente.
- Dados de contato oficiais: tel. (11) 3104-4651; Instagram @rest.labocca; horário seg–sex 11h–15h.
- Stack conforme `.bolt/prompt` (Vite + React + Tailwind, lucide-react, alias `@/`); sem pacotes extras de UI.

## Open questions & assumptions

- Substituição das imagens placeholder pelas fotos oficiais do Instagram do restaurante.
- Logo oficial do La Bocca: atualmente reproduzido em código; confirmar se o cliente fornecerá arquivo.
- Assumido site single-page com âncoras; confirmar se haverá páginas adicionais no futuro.