# Terumbu WhatsApp operations cutover

Set `TERUMBU_OPERATING_MODE=whatsapp` on the staging app and run migrations. Production CI/CD defaults to `legacy` until the repository's `TERUMBU_OPERATING_MODE` variable is set. The staging and production database and provider credentials must be separate. Local development defaults to WhatsApp mode.

## Validate in staging

- In ID and EN, confirm links go to the official Terumbu number at `wa.me/6281284505927`. Open the link and review its prepared message. Search for a scheduled trip and verify the selected date and party size appear in the prepared message.
- Sign in as an admin and verify `/admin/conservation` and `/admin/payments/external`. Record a sample donation, booking and two corporate transfers. Confirm the dashboard, receipts, seat counts and contribution totals. Repeat a transfer reference and verify the aggregate is unchanged.
- Sign in as a partner account and verify that the login opens the traveler dashboard and the old portal and its actions deny access. Review the Pulau Pramuka draft and fill in pricing and publication prerequisites when approved.

## Production handover

1. Take a read-only inventory of created and pending donations and bookings, including Midtrans orders and held seats. Retain the existing provider credentials for read-only status verification of older orders. Confirm automatic refund execution is disabled for the WhatsApp mode.
2. Deploy a reviewed commit with WhatsApp mode. Verify the public links and server-side checkout guard. Confirm administrators can open the pending queue and its linked payment history. Stop issuing old transfer instructions.
3. For each pending transaction, match the original reference and amount with bank or provider evidence. Record a received payment against its original row. For an unpaid transaction, close or expire the old provider order or instruction first, then record the outcome as expired. Contact the customer only after confirming the previous status, especially before asking them to pay again.
4. Review late provider notices in the same queue. Reconcile against the original record. If a payment arrived for a sold-out departure, agree a new departure or complete an external refund, then document its reference. Keep historical receipts, audit and settlement records.
5. During incident recovery, preserve the manual payment ledger and avoid re-enabling the legacy checkout for customers already offered the WhatsApp flow.
