/**
 * Client-activity audit trail — a confirmed ASC business requirement
 * (PRODUCT.md "Read receipt" / "Audit and Activity"): ASC needs to know
 * whether a client actually accessed a guide or document, not merely that
 * it appeared in a list or that a screen was opened.
 *
 * This is a typed seam only. No production endpoint exists yet — replace
 * the body of recordAuditEvent with a real Simple One (or complementary
 * backend) call once that integration is confirmed. Every call site in the
 * app should already be correct: VIEW only fires once content is actually
 * displayed, never on mere navigation.
 */

export type AuditEventType =
  | 'OPEN' // Detail screen opened for a valid guide/document
  | 'VIEW' // the guide/document content was actually displayed
  | 'DOWNLOAD' // the guide/document PDF was downloaded
  | 'SHARE' // native share was initiated
  | 'PIX_COPY' // the PIX code was copied (guides only)
  | 'BARCODE_COPY'; // the barcode/linha digitável was copied (guides only)

export type AuditResourceType = 'guide' | 'document';

export type AuditEvent = {
  type: AuditEventType;
  resourceType: AuditResourceType;
  resourceId: string;
  occurredAt: string; // ISO datetime
};

export async function recordAuditEvent(
  event: Omit<AuditEvent, 'occurredAt'>
): Promise<void> {
  const fullEvent: AuditEvent = { ...event, occurredAt: new Date().toISOString() };

  // Mock behavior only — invisible to the client, never surfaced in the UI.
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(
      '[audit]',
      fullEvent.type,
      fullEvent.resourceType,
      fullEvent.resourceId,
      fullEvent.occurredAt
    );
  }
}
