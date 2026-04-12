export const CONTACT_PHONE_E164 = "+96550958003" as const
/** أرقام فقط لرابط wa.me */
export const CONTACT_PHONE_WA = "96550958003" as const

export const CONTACT_TEL_HREF = `tel:${CONTACT_PHONE_E164}` as const

export function getWhatsAppInquiryUrl(serviceTitle: string) {
  const message = encodeURIComponent(`مرحباً وصلة ميديا، أرغب بالاستفسار عن خدمة: ${serviceTitle}`)
  return `https://wa.me/${CONTACT_PHONE_WA}?text=${message}`
}
