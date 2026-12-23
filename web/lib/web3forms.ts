import "server-only";

/**
 * Web3Forms access key from the WEB3FORMS_KEY env var (server side; passed to <EnquiryForm>).
 * Web3Forms keys end up in the page HTML by design, but keeping it in env means it can be rotated
 * per environment without code changes.
 */
export function web3formsKey(): string {
  const key = process.env.WEB3FORMS_KEY;
  if (!key) {
    console.warn(
      "[web3forms] WEB3FORMS_KEY is not set — enquiry forms will be rejected by Web3Forms. See web/.env.example.",
    );
    return "";
  }
  return key;
}
