export const CONTACT_INFO = {
  phoneDisplay: "+1 (305) 928-6422",
  phoneE164: "+13059286422",
  whatsappNumber: "13059286422",
} as const;

export const CONTACT_UPDATE_HISTORY = {
  previousPhoneDisplay: "+1 (214) 689-9293",
  activatedAt: "2026-12-19",
  note: "Owner confirmed ownership of the new number and authorized activation. Business identity/affiliation remediation was completed the same session prior to activation.",
} as const;

export const PENDING_CONTACT_UPDATE = {
  phoneDisplay: "+1 (305) 928-6422",
  phoneE164: "+13059286422",
  whatsappNumber: "13059286422",
  active: false,
  status:
    "Staged, not active. Owner-proposed replacement number. Blocked pending: (1) resolution of business identity/affiliation verification per .softgen/business-identity-remediation-table.md, (2) independent confirmation of phone/WhatsApp Business ownership (cannot be verified by the agent), (3) explicit public deployment authorization.",
  proposedAt: "2026-12-19",
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getTelUrl(): string {
  return `tel:${CONTACT_INFO.phoneE164}`;
}

export function getSmsUrl(body?: string): string {
  return `sms:${CONTACT_INFO.phoneE164}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
}