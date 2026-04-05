// Carrier integration configuration.
// Lists API integrations with shipping carriers.
// Some carriers were dropped in 2023 but their config entries remain.

export interface CarrierConfig {
  id: string
  name: string
  apiVersion: string
  active: boolean
  trackingUrlTemplate: string
}

export const CARRIER_CONFIGS: CarrierConfig[] = [
  {
    id: 'fedex',
    name: 'FedEx',
    apiVersion: 'v3',
    active: true,
    trackingUrlTemplate: 'https://www.fedex.com/fedextrack/?trknbr={tracking}',
  },
  {
    id: 'ups',
    name: 'UPS',
    apiVersion: 'v2',
    active: true,
    trackingUrlTemplate: 'https://www.ups.com/track?tracknum={tracking}',
  },
  {
    id: 'usps',
    name: 'USPS',
    apiVersion: 'v1',
    active: true,
    trackingUrlTemplate: 'https://tools.usps.com/go/TrackConfirmAction?tLabels={tracking}',
  },
  {
    id: 'dhl',
    name: 'DHL Express',
    apiVersion: 'v2',
    active: true,
    trackingUrlTemplate: 'https://www.dhl.com/en/express/tracking.html?AWB={tracking}',
  },
  {
    id: 'ontrac',
    name: 'OnTrac',
    apiVersion: 'v1',
    active: false,
    trackingUrlTemplate: 'https://www.ontrac.com/tracking/?number={tracking}',
  },
  {
    id: 'lasership',
    name: 'LaserShip',
    apiVersion: 'v1',
    active: false,
    trackingUrlTemplate: 'https://www.lasership.com/track/{tracking}',
  },
]

export function getActiveCarriers(): CarrierConfig[] {
  return CARRIER_CONFIGS.filter(c => c.active)
}

export function getCarrierById(id: string): CarrierConfig | undefined {
  return CARRIER_CONFIGS.find(c => c.id === id)
}

export function buildTrackingUrl(carrierId: string, trackingNumber: string): string | null {
  const carrier = getCarrierById(carrierId)
  if (!carrier) return null
  return carrier.trackingUrlTemplate.replace('{tracking}', trackingNumber)
}
