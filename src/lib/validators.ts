export function isValidTrackingNumber(tracking: string): boolean {
  return /^[A-Z]{2}\d{9}[A-Z]{2}$/.test(tracking)
}

export function isValidWarehouseId(id: string): boolean {
  return /^WH-\d{4}$/.test(id)
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isValidPhoneNumber(phone: string): boolean {
  return /^\+?1?\d{10,14}$/.test(phone.replace(/[\s()-]/g, ''))
}

// Validates the old-format route IDs (pre-2023 format)
export function isValidLegacyRouteId(id: string): boolean {
  return /^RT-[A-Z]{3}-\d{6}$/.test(id)
}

// Validates the new route ID format
export function isValidRouteId(id: string): boolean {
  return /^route_[a-z0-9]{8}$/.test(id)
}

export function isValidZipCode(zip: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zip)
}

// Used for batch import validation in the old shipment upload flow
export function validateBatchSize(count: number): { valid: boolean; message?: string } {
  if (count <= 0) return { valid: false, message: 'Batch must contain at least one item' }
  if (count > 500) return { valid: false, message: 'Batch size exceeds maximum of 500 items' }
  return { valid: true }
}
