/**
 * Feature flags for LogiOps platform.
 *
 * Managed by the platform team. Contact #team-platform on Slack
 * before modifying flag values in production.
 *
 * Last reviewed: 2024-08-14
 */

export const featureFlags = {
  /** Rolled out in Q1 2024. New route optimization engine. */
  enableNewRoutePlanner: true,

  /** Legacy shipment timeline - replaced by ShipmentTracker in v1.3 */
  showLegacyShipmentTimeline: false,

  /** Warehouse V2 table with inline editing. Still in gradual rollout. */
  useWarehouseV2Table: true,

  /** Experimental load balancer for multi-depot routing. On hold. */
  enableExperimentalLoadBalancer: false,

  /** Dark mode theming across dashboard. Active A/B test. */
  enableDarkMode: false,

  /** New customer support ticket widget. Launched last sprint. */
  enableNewSupportWidget: true,

  /** Real-time GPS tracking overlay on route maps */
  enableRealtimeTracking: true,
} as const

export type FeatureFlags = typeof featureFlags
export type FlagName = keyof FeatureFlags
