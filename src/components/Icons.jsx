// Colección de iconos SVG usados en la landing.

export function ValueIcon({ name }) {
  if (name === 'heart') {
    return (
      <svg viewBox="0 0 32 32" width="30" height="30" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M16,28 C14,26 4,19 4,12 C4,7.5 7.5,4.5 11.5,4.5 C13.5,4.5 15.2,5.5 16,7.5 C16.8,5.5 18.5,4.5 20.5,4.5 C24.5,4.5 28,7.5 28,12 C28,19 18,26 16,28 Z"
          fill="#C97E5A"
        />
      </svg>
    )
  }
  if (name === 'people') {
    return (
      <svg viewBox="0 0 32 32" width="30" height="30" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="9" r="4.5" fill="#C97E5A" />
        <path
          d="M8,27 C8,21 11.5,17.5 16,17.5 C20.5,17.5 24,21 24,27"
          stroke="#C97E5A"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="25" cy="8" r="3" fill="#E8A87C" />
        <path d="M22,13 Q27,12 28,16" stroke="#C97E5A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    )
  }
  // star
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16,3 L18.8,11.5 L27.5,11.5 L20.8,16.8 L23.2,25.2 L16,20 L8.8,25.2 L11.2,16.8 L4.5,11.5 L13.2,11.5 Z"
        fill="#C97E5A"
      />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 18 18" width="17" height="17" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="8" fill="rgba(201,126,90,0.18)" />
      <path
        d="M5.5,9 L7.5,11 L12.5,6.5"
        stroke="#C97E5A"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ProductIcon({ name }) {
  const stroke = 'rgba(255,255,255,0.65)'
  if (name === 'book') {
    return (
      <svg viewBox="0 0 56 56" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="30" height="40" rx="4" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5" />
        <rect x="14" y="6" width="30" height="40" rx="4" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.32)" strokeWidth="1.5" />
        <line x1="20" y1="19" x2="38" y2="19" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="26" x2="38" y2="26" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="33" x2="30" y2="33" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  }
  if (name === 'play') {
    return (
      <svg viewBox="0 0 56 56" width="64" height="64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="28" cy="28" r="24" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.38)" strokeWidth="1.5" />
        <polygon points="22,18 22,38 40,28" fill="rgba(255,255,255,0.92)" />
      </svg>
    )
  }
  if (name === 'gift') {
    return (
      <svg viewBox="0 0 56 56" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="28" width="36" height="22" rx="3" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        <rect x="8" y="22" width="40" height="8" rx="3" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
        <line x1="28" y1="22" x2="28" y2="50" stroke="rgba(255,255,255,0.7)" strokeWidth="2.5" />
        <line x1="8" y1="26" x2="48" y2="26" stroke="rgba(255,255,255,0.7)" strokeWidth="2.5" />
        <path
          d="M28,22 C24,14 16,14 18,20 C20,24 28,22 28,22 C28,22 36,24 38,20 C40,14 32,14 28,22 Z"
          fill="rgba(255,255,255,0.4)"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="1"
        />
      </svg>
    )
  }
  // calendar
  return (
    <svg viewBox="0 0 56 56" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="14" width="40" height="34" rx="4" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5" />
      <rect x="8" y="14" width="40" height="12" rx="4" fill="rgba(255,255,255,0.25)" />
      <line x1="18" y1="8" x2="18" y2="18" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round" />
      <line x1="38" y1="8" x2="38" y2="18" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="34" r="2" fill="rgba(255,255,255,0.6)" />
      <circle cx="28" cy="34" r="2" fill="rgba(255,255,255,0.6)" />
      <circle cx="38" cy="34" r="2" fill="rgba(255,255,255,0.6)" />
      <circle cx="18" cy="42" r="2" fill="rgba(255,255,255,0.6)" />
      <circle cx="28" cy="42" r="2.5" fill="rgba(255,255,255,0.88)" />
    </svg>
  )
}

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="6" stroke="#F5C5A3" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4.2" stroke="#F5C5A3" strokeWidth="1.5" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="#F5C5A3" />
    </svg>
  )
}

export function TiktokIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M9,12 a4,4 0 1,0 4,4 V5 a6,6 0 0,0 6,5"
        stroke="#F5C5A3"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
