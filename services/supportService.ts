/**
 * "Falar com a ASC" seam. No real support/chat integration is defined yet —
 * this preserves the guide/document context a future integration will need,
 * so the client never has to explain which one they mean.
 */

export type SupportContext =
  | { resourceType: 'guide' | 'document'; resourceId: string }
  | { resourceType?: undefined; resourceId?: undefined };

export async function startSupportConversation(context: SupportContext = {}): Promise<void> {
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(
      '[support] contact requested',
      context.resourceType ? `for ${context.resourceType} ${context.resourceId}` : '(general)'
    );
  }
}
