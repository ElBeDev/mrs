import styles from './WhatsAppButton.module.css'
import Icon from './Icon'
import { whatsappLink } from '../data/site'

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink('Hi! I would like information about your immigration services.')}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.fab}
      aria-label="Chat with us on WhatsApp"
    >
      <Icon name="whatsapp" />
      <span className={styles.label}>Chat with us</span>
    </a>
  )
}
