export function formatPhone(phone: string): string {
  // Ensure +34 prefix for Spain
  if (!phone.startsWith('+')) {
    return `+34${phone.replace(/\s/g, '')}`
  }
  return phone
}

export function calculateTotal(items: any[]): number {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
}