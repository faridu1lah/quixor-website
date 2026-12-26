'use server'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message: string
  errors?: Record<string, string>
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function submitContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()
  const company = String(formData.get('company') ?? '').trim()
  const service = String(formData.get('service') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Vul uw naam in.'
  if (!isValidEmail(email)) errors.email = 'Vul een geldig e-mailadres in.'
  if (message.length < 10) errors.message = 'Vertel ons kort waar we u mee kunnen helpen.'

  if (Object.keys(errors).length > 0) {
    return {
      status: 'error',
      message: 'Controleer de gemarkeerde velden en probeer het opnieuw.',
      errors,
    }
  }

  // In productie zou hier de aanvraag worden opgeslagen of gemaild.
  console.log('[v0] Nieuwe contactaanvraag:', { name, email, phone, company, service })

  return {
    status: 'success',
    message: `Bedankt ${name}! We hebben uw aanvraag ontvangen en nemen binnen één werkdag contact met u op.`,
  }
}
