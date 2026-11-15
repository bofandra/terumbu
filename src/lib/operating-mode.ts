/** The legacy mode is available for rollback and isolated compatibility tests. */
export function usesWhatsAppOperations() {
  return process.env.TERUMBU_OPERATING_MODE !== "legacy";
}
