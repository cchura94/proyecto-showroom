import { contact, project } from '../data/project'

/** Devuelve el enlace de WhatsApp con el mensaje ya codificado. */
export function whatsappUrl(message = `Hola, quisiera recibir más información sobre ${project.name}.`) {
  const number = String(contact.whatsapp || '').replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
