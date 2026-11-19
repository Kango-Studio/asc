import type { AuthUser, Company, ClientDocument, ClientNotification, Guide } from '../types';

/**
 * Realistic placeholder data standing in for the Simple One integration.
 * Shared by every mock service (home, guias, ...) so screens stay consistent
 * with each other. Replace with real Simple One fetches once its API
 * contract is confirmed — nothing outside the `services/*Service.ts` files
 * should need to change.
 *
 * Two personas exist so the progressive single/multi-company UX (see
 * PRODUCT.md "single company is the default experience") can be verified:
 * Marina (1 company — the common, shipped-default path) and Carlos (3
 * companies — the switcher path). mockCurrentUserId picks which one is
 * "logged in"; flip it to 'carlos' only to test the multi-company path.
 */

export const mockUsers: AuthUser[] = [
  {
    id: 'marina',
    name: 'Marina Ribeiro',
    email: 'teste@gmail.com',
    companyIds: ['aurora-distribuidora'],
  },
  {
    id: 'carlos',
    name: 'Carlos Almeida',
    email: 'carlos.almeida@exemplo.com',
    companyIds: ['carlos-tecnologia', 'carlos-comercio-sul', 'carlos-servicos'],
  },
];

export const mockCurrentUserId = 'marina';

export const mockCompanies: Company[] = [
  { id: 'aurora-distribuidora', name: 'Aurora Distribuidora LTDA', cnpj: '12.345.678/0001-90' },
  { id: 'carlos-tecnologia', name: 'Almeida Tecnologia LTDA', cnpj: '11.222.333/0001-44' },
  { id: 'carlos-comercio-sul', name: 'Comércio Sul Almeida LTDA', cnpj: '22.333.444/0001-55' },
  { id: 'carlos-servicos', name: 'Serviços Almeida ME', cnpj: '33.444.555/0001-66' },
];

export const mockGuides: Guide[] = [
  // Aurora Distribuidora (Marina) — unpaid, spanning every relative-date state.
  {
    id: 'guide-darf-overdue',
    companyId: 'aurora-distribuidora',
    title: 'DARF',
    competence: 'Competência 08/2026',
    amountCents: 31240,
    dueDate: '2026-09-18',
    status: 'overdue',
    // External-link-only capability — no PIX/barcode for this one.
    paymentOptions: {
      paymentUrl: 'https://pagamento.exemplo.asc/guia/guide-darf-overdue',
    },
  },
  {
    id: 'guide-iss-today',
    companyId: 'aurora-distribuidora',
    title: 'ISS',
    competence: 'Competência 09/2026',
    amountCents: 45600,
    dueDate: '2026-09-24',
    status: 'due-soon',
    // PIX-only capability.
    paymentOptions: {
      pixCode:
        '00020126580014BR.GOV.BCB.PIX0136b7e4f1a2-5c8d-4b3f-a1e2-9f7c0b2d3e4f5204000053039865404456.005802BR5913ASC CONTABIL6009SAO PAULO62070503***6304A1B2',
    },
  },
  {
    id: 'guide-das-09-2026',
    companyId: 'aurora-distribuidora',
    title: 'DAS — Simples Nacional',
    competence: 'Competência 09/2026',
    amountCents: 84200,
    dueDate: '2026-09-25',
    status: 'due-soon',
    // PIX + barcode both available.
    paymentOptions: {
      pixCode:
        '00020126580014BR.GOV.BCB.PIX0136a3f2c9d1-4b7e-4a2f-9c1d-8e6f0a1b2c3d5204000053039865406842.005802BR5913ASC CONTABIL6009SAO PAULO62070503***6304E2CA',
      barcode: '85890000001-2 84200123456-7 78901234567-8 90123456789-0',
    },
  },
  {
    id: 'guide-inss-nextweek',
    companyId: 'aurora-distribuidora',
    title: 'INSS',
    competence: 'Competência 09/2026',
    amountCents: 64510,
    dueDate: '2026-09-29',
    status: 'due-soon',
    // PDF only — no payment capability exposed by the API for this guide.
  },
  {
    id: 'guide-darf-later',
    companyId: 'aurora-distribuidora',
    title: 'DARF',
    competence: 'Competência 09/2026',
    amountCents: 120490,
    dueDate: '2026-10-20',
    status: 'due-soon',
    // PDF only.
  },
  // Aurora Distribuidora — paid history.
  {
    id: 'guide-iss-08-2026-paid',
    companyId: 'aurora-distribuidora',
    title: 'ISS',
    competence: 'Competência 08/2026',
    amountCents: 39800,
    dueDate: '2026-08-20',
    status: 'paid',
    paidAt: '2026-09-22',
  },
  {
    id: 'guide-das-08-2026',
    companyId: 'aurora-distribuidora',
    title: 'DAS — Simples Nacional',
    competence: 'Competência 08/2026',
    amountCents: 79150,
    dueDate: '2026-08-20',
    status: 'paid',
    paidAt: '2026-08-19',
  },
  {
    id: 'guide-darf-07-2026-paid',
    companyId: 'aurora-distribuidora',
    title: 'DARF',
    competence: 'Competência 07/2026',
    amountCents: 28950,
    dueDate: '2026-07-20',
    status: 'paid',
    paidAt: '2026-07-18',
  },
  {
    id: 'guide-inss-06-2026-paid',
    companyId: 'aurora-distribuidora',
    title: 'INSS',
    competence: 'Competência 06/2026',
    amountCents: 58900,
    dueDate: '2026-06-20',
    status: 'paid',
    paidAt: '2026-06-19',
  },
  // Carlos — Almeida Tecnologia: one unpaid guide due soon.
  {
    id: 'guide-das-tecnologia-10-2026',
    companyId: 'carlos-tecnologia',
    title: 'DAS — Simples Nacional',
    competence: 'Competência 10/2026',
    amountCents: 68900,
    dueDate: '2026-10-05',
    status: 'due-soon',
    paymentOptions: {
      pixCode:
        '00020126580014BR.GOV.BCB.PIX0136c4d5e6f7-1a2b-4c3d-8e9f-0a1b2c3d4e5f5204000053039865406890.005802BR5913ASC CONTABIL6009SAO PAULO62070503***6304B7D1',
    },
  },
  // Carlos — Comércio Sul: paid history only.
  {
    id: 'guide-das-comercio-sul-09-2026',
    companyId: 'carlos-comercio-sul',
    title: 'DAS — Simples Nacional',
    competence: 'Competência 09/2026',
    amountCents: 92150,
    dueDate: '2026-09-20',
    status: 'paid',
    paidAt: '2026-09-19',
  },
  // Carlos — Serviços: fully paid, demonstrates the calm "tudo em dia" state.
  {
    id: 'guide-iss-servicos-09-2026',
    companyId: 'carlos-servicos',
    title: 'ISS',
    competence: 'Competência 09/2026',
    amountCents: 21300,
    dueDate: '2026-09-10',
    status: 'paid',
    paidAt: '2026-09-08',
  },
];

export const mockDocuments: ClientDocument[] = [
  {
    id: 'doc-balancete-09-2026',
    companyId: 'aurora-distribuidora',
    title: 'Balancete — Setembro/2026',
    kind: 'contabil',
    receivedAt: '2026-09-20T13:40:00-03:00',
    readAt: null,
  },
  {
    id: 'doc-guia-das-09-2026',
    companyId: 'aurora-distribuidora',
    title: 'Guia DAS — Setembro/2026',
    kind: 'fiscal',
    receivedAt: '2026-09-19T09:15:00-03:00',
    readAt: '2026-09-19T18:02:00-03:00',
  },
  {
    id: 'doc-balanco-patrimonial-2025',
    companyId: 'aurora-distribuidora',
    title: 'Balanço Patrimonial 2025',
    kind: 'contabil',
    receivedAt: '2026-09-22T10:00:00-03:00',
    readAt: null,
  },
  {
    id: 'doc-contrato-social-3a-alteracao',
    companyId: 'aurora-distribuidora',
    title: 'Contrato Social — 3ª Alteração',
    kind: 'contrato',
    receivedAt: '2026-09-18T11:00:00-03:00',
    readAt: '2026-09-18T15:00:00-03:00',
  },
  {
    id: 'doc-comprovante-das-08-2026',
    companyId: 'aurora-distribuidora',
    title: 'Comprovante DAS — Agosto/2026',
    kind: 'comprovante',
    receivedAt: '2026-09-15T09:00:00-03:00',
    readAt: '2026-09-15T20:00:00-03:00',
  },
  {
    id: 'doc-certificado-digital',
    companyId: 'aurora-distribuidora',
    title: 'Certificado Digital',
    kind: 'outro',
    receivedAt: '2026-08-01T09:00:00-03:00',
    readAt: '2026-08-02T10:00:00-03:00',
  },
  // Carlos — Almeida Tecnologia.
  {
    id: 'doc-balancete-tecnologia-09-2026',
    companyId: 'carlos-tecnologia',
    title: 'Balancete — Setembro/2026',
    kind: 'contabil',
    receivedAt: '2026-09-21T11:00:00-03:00',
    readAt: null,
  },
  // Carlos — Comércio Sul.
  {
    id: 'doc-comprovante-comercio-sul-09-2026',
    companyId: 'carlos-comercio-sul',
    title: 'Comprovante DAS — Setembro/2026',
    kind: 'comprovante',
    receivedAt: '2026-09-19T16:00:00-03:00',
    readAt: '2026-09-19T20:00:00-03:00',
  },
  // Carlos — Serviços.
  {
    id: 'doc-contrato-servicos',
    companyId: 'carlos-servicos',
    title: 'Contrato de Prestação de Serviços',
    kind: 'contrato',
    receivedAt: '2026-09-10T09:00:00-03:00',
    readAt: null,
  },
];

export const mockNotifications: ClientNotification[] = [
  // Aurora Distribuidora (Marina) — mixed read/unread, spanning Hoje / Esta semana / Anteriores.
  {
    id: 'notif-guide-overdue-darf',
    companyId: 'aurora-distribuidora',
    type: 'GUIDE_OVERDUE',
    title: 'Guia vencida',
    message: 'DARF — Agosto/2026',
    secondary: 'Venceu há 6 dias',
    resourceType: 'guide',
    resourceId: 'guide-darf-overdue',
    createdAt: '2026-09-24T08:00:00-03:00',
    readAt: null,
  },
  {
    id: 'notif-guide-due-iss',
    companyId: 'aurora-distribuidora',
    type: 'GUIDE_DUE',
    title: 'Guia vence hoje',
    message: 'ISS — Setembro/2026',
    resourceType: 'guide',
    resourceId: 'guide-iss-today',
    createdAt: '2026-09-24T07:30:00-03:00',
    readAt: null,
  },
  {
    id: 'notif-new-document-balanco-patrimonial',
    companyId: 'aurora-distribuidora',
    type: 'NEW_DOCUMENT',
    title: 'Novo documento disponível',
    message: 'Balanço Patrimonial 2025',
    secondary: 'Recebido em 22/09/2026',
    resourceType: 'document',
    resourceId: 'doc-balanco-patrimonial-2025',
    createdAt: '2026-09-22T10:00:00-03:00',
    readAt: null,
  },
  {
    id: 'notif-new-document-balancete',
    companyId: 'aurora-distribuidora',
    type: 'NEW_DOCUMENT',
    title: 'Novo documento disponível',
    message: 'Balancete — Setembro/2026',
    secondary: 'Recebido em 20/09/2026',
    resourceType: 'document',
    resourceId: 'doc-balancete-09-2026',
    createdAt: '2026-09-20T13:40:00-03:00',
    readAt: null,
  },
  {
    id: 'notif-new-guide-darf-later',
    companyId: 'aurora-distribuidora',
    type: 'NEW_GUIDE',
    title: 'Nova guia disponível',
    message: 'DARF — Setembro/2026',
    secondary: 'Vence em 26 dias',
    resourceType: 'guide',
    resourceId: 'guide-darf-later',
    createdAt: '2026-09-21T09:00:00-03:00',
    readAt: '2026-09-21T19:00:00-03:00',
  },
  {
    id: 'notif-payment-confirmed-das-08',
    companyId: 'aurora-distribuidora',
    type: 'PAYMENT_CONFIRMED',
    title: 'Pagamento confirmado',
    message: 'DAS — Simples Nacional — Agosto/2026',
    resourceType: 'guide',
    resourceId: 'guide-das-08-2026',
    createdAt: '2026-08-21T10:05:00-03:00',
    readAt: '2026-08-21T15:00:00-03:00',
  },
  {
    id: 'notif-general-manutencao',
    companyId: 'aurora-distribuidora',
    type: 'GENERAL',
    title: 'Atualização do aplicativo',
    message: 'O portal da ASC passará por manutenção programada no próximo fim de semana.',
    createdAt: '2026-07-15T09:00:00-03:00',
    readAt: '2026-07-15T09:05:00-03:00',
  },
  // Carlos — Almeida Tecnologia (his default-selected company).
  {
    id: 'notif-carlos-new-guide-das',
    companyId: 'carlos-tecnologia',
    type: 'NEW_GUIDE',
    title: 'Nova guia disponível',
    message: 'DAS — Simples Nacional — Outubro/2026',
    secondary: 'Vence em 10 dias',
    resourceType: 'guide',
    resourceId: 'guide-das-tecnologia-10-2026',
    createdAt: '2026-09-25T08:00:00-03:00',
    readAt: null,
  },
  // Carlos — Comércio Sul.
  {
    id: 'notif-carlos-payment-confirmed',
    companyId: 'carlos-comercio-sul',
    type: 'PAYMENT_CONFIRMED',
    title: 'Pagamento confirmado',
    message: 'DAS — Simples Nacional — Setembro/2026',
    resourceType: 'guide',
    resourceId: 'guide-das-comercio-sul-09-2026',
    createdAt: '2026-09-20T15:30:00-03:00',
    readAt: '2026-09-20T16:00:00-03:00',
  },
  // Carlos — Serviços: unread and belongs to a company he hasn't selected by
  // default — this is the notification used to verify that opening it
  // switches the global selected company before navigating to the resource.
  {
    id: 'notif-carlos-new-document-contrato',
    companyId: 'carlos-servicos',
    type: 'NEW_DOCUMENT',
    title: 'Novo documento disponível',
    message: 'Contrato de Prestação de Serviços',
    secondary: 'Recebido em 10/09/2026',
    resourceType: 'document',
    resourceId: 'doc-contrato-servicos',
    createdAt: '2026-09-10T09:00:00-03:00',
    readAt: null,
  },
];
