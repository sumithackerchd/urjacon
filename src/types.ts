export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  district: string;
  discom: string;
  plantCapacityKw: number;
  monthlyBill: number;
  roofAreaSqFt: number;
  status: 'New' | 'Contacted' | 'Survey Scheduled' | 'Installed' | 'Archived';
  dateCreated: string;
  notes?: string;
}

export type PanelType = 'mono_perc' | 'bifacial' | 'polycrystalline';

export interface CalculatorInputs {
  monthlyBill: number; // in INR
  sanctionedLoad: number; // in kW
  roofArea: number; // in sq ft
  panelType: PanelType;
}

export interface CalculatorOutputs {
  recommendedCapacityKw: number;
  panelsCount: number;
  panelWattage: number;
  requiredAreaSqFt: number;
  
  // Costing
  costPerKw: number;
  totalCostMin: number;
  totalCostMax: number;
  
  // Subsidies
  centralSubsidy: number; // PM Surya Ghar CFA
  stateSubsidy: number; // UP State Government Subsidy
  totalSubsidy: number;
  
  // Final Financials
  netCostMin: number;
  netCostMax: number;
  
  // Performance
  dailyGenerationKwh: number;
  monthlyGenerationKwh: number;
  yearlyGenerationKwh: number;
  monthlySavingsRs: number;
  yearlySavingsRs: number;
  paybackYears: number;
  lifetimeSavings25Yrs: number;
  
  // Environmental Impact
  co2SavedTons: number;
  treesPlantedEquivalent: number;
}

export interface District {
  name: string;
  discom: string;
  region: 'Purvanchal' | 'Paschimanchal' | 'Madhyanchal' | 'Bundelkhand' | 'Dakshinanchal';
  officeAddress: string;
}

export interface DiscomInfo {
  code: string;
  fullName: string;
  website: string;
  helpline: string;
  headquarters: string;
}
