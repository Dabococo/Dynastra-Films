import { useEffect } from 'react'

export default function ContactPage() {
  useEffect(() => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return null
}
