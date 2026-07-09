/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceDetail {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  keySpecs: string[];
  applications: string[];
  imageAlt: string;
  image?: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  badge?: string;
  highlighted?: boolean;
}

export interface ComponentSpecification {
  id: string;
  name: string;
  category: "turned" | "fastener" | "custom";
  baseMaterial: string[];
  toleranceLimit: string;
  maxDiameter: string;
  surfaceFinish: string;
}

export interface CalculatorState {
  material: string;
  operation: "turning" | "drilling" | "milling";
  diameter: number; // in mm
  cuttingSpeed: number; // m/min
  feedRate: number; // mm/rev or mm/tooth
}

export interface QuoteRequest {
  name: string;
  email: string;
  phone: string;
  company: string;
  componentType: string;
  volume: string;
  material: string;
  tolerances: string;
  additionalSpecs: string;
}
