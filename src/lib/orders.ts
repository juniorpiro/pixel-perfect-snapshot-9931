export const ORDER_STATUS = [
  "aguardando_pagamento",
  "pagamento_confirmado",
  "em_separacao",
  "enviado",
  "entregue",
  "cancelado",
] as const;

export const statusLabel: Record<string, string> = {
  aguardando_pagamento: "Aguardando pagamento",
  pagamento_confirmado: "Pagamento confirmado",
  em_separacao: "Em separação",
  enviado: "Enviado",
  entregue: "Entregue",
  cancelado: "Cancelado",
  pago: "Pagamento confirmado",
};
