/**
 * Domain types for ASC Mobile.
 *
 * These mirror what the Simple One integration is expected to expose
 * (see PRODUCT.md "Simple One dependency"), not an invented backend model.
 * Field names and shapes will be revisited once real Simple One API
 * contracts are confirmed.
 */

export type Company = {
  id: string;
  name: string;
  cnpj: string;
};

/**
 * Who is logged in and which companies they're authorized to see. Most ASC
 * clients have exactly one company — see PRODUCT.md "single company is the
 * default experience": UI treats company context as a plain, non-interactive
 * label whenever companyIds.length === 1, and only becomes an interactive
 * switcher once it's greater than 1.
 */
export type AuthUser = {
  id: string;
  name: string;
  email: string;
  companyIds: string[];
};

export type GuideStatus = 'overdue' | 'due-soon' | 'paid';

/**
 * What a client can actually do to pay this guide — the API may expose any
 * subset, including none (PDF-only). The UI must adapt, never assume.
 */
export type GuidePaymentOptions = {
  /** PIX "copia e cola" payload. */
  pixCode?: string;
  /** Barcode / linha digitável. */
  barcode?: string;
  /** External payment link provided by ASC's payment processor. */
  paymentUrl?: string;
};

export type Guide = {
  id: string;
  companyId: string;
  /** e.g. "DAS", "ISS", "DARF" — the guide/tax document name as Simple One reports it. */
  title: string;
  /** Reference period, e.g. "Competência 09/2026". */
  competence: string;
  amountCents: number;
  dueDate: string; // ISO date
  status: GuideStatus;
  /** Set only once the guide has actually been paid. */
  paidAt?: string; // ISO date
  /** Absent entirely for a "PDF only" guide — never assume a payment method exists. */
  paymentOptions?: GuidePaymentOptions;
};

export type DocumentKind = 'contabil' | 'fiscal' | 'contrato' | 'comprovante' | 'outro';

export type ClientDocument = {
  id: string;
  companyId: string;
  title: string;
  kind: DocumentKind;
  receivedAt: string; // ISO datetime
  /** Set only once the client has genuinely opened the document (see PRODUCT.md read-receipt rule). */
  readAt: string | null;
};

export type NotificationType =
  | 'NEW_GUIDE'
  | 'GUIDE_DUE'
  | 'GUIDE_OVERDUE'
  | 'NEW_DOCUMENT'
  | 'PAYMENT_CONFIRMED'
  | 'GENERAL';

export type NotificationResourceType = 'guide' | 'document';

export type ClientNotification = {
  id: string;
  companyId: string;
  type: NotificationType;
  /** Semantic event sentence, e.g. "Novo documento disponível". */
  title: string;
  /** The resource identifier line, e.g. "DARF — Setembro/2026". */
  message: string;
  /** Optional relative-time/status line, e.g. "Vence em 26 dias". Not every type has one. */
  secondary?: string;
  /** Absent for GENERAL notifications, which may have no destination. */
  resourceType?: NotificationResourceType;
  resourceId?: string;
  createdAt: string; // ISO datetime
  /** null while unread; set once the client opens the notification. Drives the Home bell indicator. */
  readAt: string | null;
};

export type OverallStatus = 'em-dia' | 'atencao';

export type HomeData = {
  clientName: string;
  companies: Company[];
  activeCompanyId: string;
  overallStatus: OverallStatus;
  guides: Guide[];
  documents: ClientDocument[];
  notifications: ClientNotification[];
};

export type GuiasData = {
  companies: Company[];
  activeCompanyId: string;
  guides: Guide[];
};

export type GuiaDetailData = {
  guide: Guide;
  company: Company;
};

export type DocumentosData = {
  companies: Company[];
  activeCompanyId: string;
  documents: ClientDocument[];
};
