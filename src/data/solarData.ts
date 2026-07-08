import { District, DiscomInfo, Lead, CalculatorOutputs } from '../types';

export const DISCOMS: Record<string, DiscomInfo> = {
  PVVNL: {
    code: 'PVVNL',
    fullName: 'Paschimanchal Vidyut Vitran Nigam Limited',
    website: 'https://pvvnl.org',
    helpline: '1800-180-3002 / 1912',
    headquarters: 'Meerut'
  },
  MVVNL: {
    code: 'MVVNL',
    fullName: 'Madhyanchal Vidyut Vitran Nigam Limited',
    website: 'https://mvvnl.in',
    helpline: '1800-180-1912 / 1912',
    headquarters: 'Lucknow'
  },
  PuVVNL: {
    code: 'PuVVNL',
    fullName: 'Purvanchal Vidyut Vitran Nigam Limited',
    website: 'https://puvvnl.up.nic.in',
    helpline: '1800-180-5025 / 1912',
    headquarters: 'Varanasi'
  },
  DVVNL: {
    code: 'DVVNL',
    fullName: 'Dakshinanchal Vidyut Vitran Nigam Limited',
    website: 'https://dvvnl.org',
    helpline: '1800-180-3023 / 1912',
    headquarters: 'Agra'
  },
  KESCO: {
    code: 'KESCO',
    fullName: 'Kanpur Electricity Supply Company',
    website: 'https://kesco.co.in',
    helpline: '1800-180-1912 / 1912',
    headquarters: 'Kanpur'
  }
};

export const UP_DISTRICTS: District[] = [
  { name: 'Lucknow', discom: 'MVVNL', region: 'Madhyanchal', officeAddress: 'MVVNL Headquarters, Gokhale Marg, Lucknow' },
  { name: 'Kanpur', discom: 'KESCO', region: 'Dakshinanchal', officeAddress: 'KESCO Head Office, Civil Lines, Kanpur' },
  { name: 'Varanasi', discom: 'PuVVNL', region: 'Purvanchal', officeAddress: 'PuVVNL Vidyut Nagar, DLW, Varanasi' },
  { name: 'Prayagraj (Allahabad)', discom: 'PuVVNL', region: 'Purvanchal', officeAddress: 'PuVVNL Office, George Town, Prayagraj' },
  { name: 'Meerut', discom: 'PVVNL', region: 'Paschimanchal', officeAddress: 'PVVNL Victoria Park, Meerut' },
  { name: 'Agra', discom: 'DVVNL', region: 'Dakshinanchal', officeAddress: 'DVVNL Urja Bhawan, Bypass Road, Agra' },
  { name: 'Ghaziabad', discom: 'PVVNL', region: 'Paschimanchal', officeAddress: 'Vidyut Vihar, Navyug Market, Ghaziabad' },
  { name: 'Noida (Gautam Buddha Nagar)', discom: 'PVVNL', region: 'Paschimanchal', officeAddress: 'Sector 16, Noida Power Co Ltd / PVVNL' },
  { name: 'Greater Noida', discom: 'PVVNL', region: 'Paschimanchal', officeAddress: 'Knowledge Park-I, Greater Noida' },
  { name: 'Gorakhpur', discom: 'PuVVNL', region: 'Purvanchal', officeAddress: 'PuVVNL Mohaddipur, Gorakhpur' },
  { name: 'Bareilly', discom: 'PVVNL', region: 'Paschimanchal', officeAddress: 'PVVNL Rajendra Nagar, Bareilly' },
  { name: 'Aligarh', discom: 'DVVNL', region: 'Dakshinanchal', officeAddress: 'DVVNL Laldiggi, Aligarh' },
  { name: 'Moradabad', discom: 'PVVNL', region: 'Paschimanchal', officeAddress: 'Vidyut Nagar, Delhi Road, Moradabad' },
  { name: 'Saharanpur', discom: 'PVVNL', region: 'Paschimanchal', officeAddress: 'PVVNL Court Road, Saharanpur' },
  { name: 'Ayodhya (Faizabad)', discom: 'MVVNL', region: 'Madhyanchal', officeAddress: 'MVVNL Civil Lines, Ayodhya' },
  { name: 'Jhansi', discom: 'DVVNL', region: 'Bundelkhand', officeAddress: 'DVVNL Civil Lines, Jhansi' },
  { name: 'Mathura', discom: 'DVVNL', region: 'Dakshinanchal', officeAddress: 'DVVNL Krishna Nagar, Mathura' },
  { name: 'Muzaffarnagar', discom: 'PVVNL', region: 'Paschimanchal', officeAddress: 'PVVNL Bhopa Road, Muzaffarnagar' },
  { name: 'Mirzapur', discom: 'PuVVNL', region: 'Purvanchal', officeAddress: 'Vidyut Parishad, Mirzapur' },
  { name: 'Balarampur', discom: 'MVVNL', region: 'Madhyanchal', officeAddress: 'MVVNL Station Road, Balarampur' },
  { name: 'Gonda', discom: 'MVVNL', region: 'Madhyanchal', officeAddress: 'MVVNL Gonda Office, Gonda' },
  { name: 'Basti', discom: 'PuVVNL', region: 'Purvanchal', officeAddress: 'Vidyut Vitran Mandal, Basti' },
  { name: 'Sultanpur', discom: 'MVVNL', region: 'Madhyanchal', officeAddress: 'MVVNL Sultanpur Junction Road' },
  { name: 'Raebareli', discom: 'MVVNL', region: 'Madhyanchal', officeAddress: 'MVVNL Jail Road, Raebareli' },
  { name: 'Amethi', discom: 'MVVNL', region: 'Madhyanchal', officeAddress: 'MVVNL Gauri Ganj, Amethi' },
  { name: 'Hardoi', discom: 'MVVNL', region: 'Madhyanchal', officeAddress: 'MVVNL Hardoi Office' },
  { name: 'Sitapur', discom: 'MVVNL', region: 'Madhyanchal', officeAddress: 'MVVNL Sitapur City' },
  { name: 'Barabanki', discom: 'MVVNL', region: 'Madhyanchal', officeAddress: 'MVVNL Dewa Road, Barabanki' },
  { name: 'Lakhimpur Kheri', discom: 'MVVNL', region: 'Madhyanchal', officeAddress: 'MVVNL Lakhimpur' },
  { name: 'Azamgarh', discom: 'PuVVNL', region: 'Purvanchal', officeAddress: 'PuVVNL Azamgarh H.O.' },
  { name: 'Jaunpur', discom: 'PuVVNL', region: 'Purvanchal', officeAddress: 'PuVVNL Jaunpur City' },
  { name: 'Ghazipur', discom: 'PuVVNL', region: 'Purvanchal', officeAddress: 'PuVVNL Ghazipur' },
  { name: 'Chandauli', discom: 'PuVVNL', region: 'Purvanchal', officeAddress: 'PuVVNL Mughalsarai, Chandauli' },
  { name: 'Banda', discom: 'DVVNL', region: 'Bundelkhand', officeAddress: 'DVVNL Banda' },
  { name: 'Chitrakoot', discom: 'DVVNL', region: 'Bundelkhand', officeAddress: 'DVVNL Karwi, Chitrakoot' }
];

export const MOCK_LEADS: Lead[] = [
  {
    id: 'lead-1',
    name: 'Sumit Giri',
    phone: '9876543210',
    email: 'sumitgiri.chandausi@gmail.com',
    district: 'Chandauli',
    discom: 'PuVVNL',
    plantCapacityKw: 3,
    monthlyBill: 4500,
    roofAreaSqFt: 350,
    status: 'Survey Scheduled',
    dateCreated: '2026-07-07T10:30:00Z',
    notes: 'Inquired specifically about UP state subsidy of Rs 30,000 for a 3kW system. Wants Mono PERC panels.'
  },
  {
    id: 'lead-2',
    name: 'Amit Kumar Mishra',
    phone: '9450123456',
    email: 'amit.mishra@yahoo.com',
    district: 'Lucknow',
    discom: 'MVVNL',
    plantCapacityKw: 2,
    monthlyBill: 2800,
    roofAreaSqFt: 220,
    status: 'New',
    dateCreated: '2026-07-08T01:15:00Z',
    notes: '2kW installation request. Looking for immediate cost estimation.'
  },
  {
    id: 'lead-3',
    name: 'Rajesh Sharma',
    phone: '8765432109',
    email: 'sharma.rajesh@gmail.com',
    district: 'Noida (Gautam Buddha Nagar)',
    discom: 'PVVNL',
    plantCapacityKw: 5,
    monthlyBill: 8500,
    roofAreaSqFt: 600,
    status: 'Installed',
    dateCreated: '2026-06-15T14:20:00Z',
    notes: '5kW Bifacial panel installation completed with Net Meter. State subsidy of ₹30,000 and Central subsidy of ₹78,000 disbursed.'
  },
  {
    id: 'lead-4',
    name: 'Vinay Gupta',
    phone: '7654321098',
    email: 'vinay.gupta@outlook.com',
    district: 'Kanpur',
    discom: 'KESCO',
    plantCapacityKw: 1,
    monthlyBill: 1200,
    roofAreaSqFt: 120,
    status: 'Contacted',
    dateCreated: '2026-07-05T08:45:00Z',
    notes: '1kW small installation for domestic use. Requested information on finance option.'
  }
];

export const PANEL_SPECS = {
  mono_perc: {
    label: 'Mono PERC (High Efficiency)',
    efficiency: '21.5%',
    costPerKw: 58000,
    wattage: 540,
    areaPerPanelSqFt: 24,
    tempCoeff: '-0.35%/°C',
    warranty: '25 Years Output'
  },
  bifacial: {
    label: 'Bifacial (Dual Generation - Premium)',
    efficiency: '22.8%',
    costPerKw: 65000,
    wattage: 550,
    areaPerPanelSqFt: 24,
    tempCoeff: '-0.34%/°C',
    warranty: '30 Years Output'
  },
  polycrystalline: {
    label: 'Polycrystalline (Budget Friendly)',
    efficiency: '17.2%',
    costPerKw: 48000,
    wattage: 330,
    areaPerPanelSqFt: 20,
    tempCoeff: '-0.40%/°C',
    warranty: '25 Years Output'
  }
};

/**
 * Solar subsidy logic for UP and central governments
 * @param inputs inputs for the calculation
 * 
 * UP State Subsidy:
 * - Rs. 15,000 per kW, capped at maximum Rs. 30,000
 * 
 * Central Subsidy (PM Surya Ghar CFA):
 * - 1 kW: Rs. 30,000
 * - 2 kW: Rs. 60,000
 * - 3 kW or higher: Rs. 78,000 max
 */
export function calculateSolar(
  monthlyBill: number,
  sanctionedLoad: number,
  roofAreaSqFt: number,
  panelType: 'mono_perc' | 'bifacial' | 'polycrystalline'
): CalculatorOutputs {
  // 1. Calculate recommended capacity (kW) based on monthly bill as per strict user rules:
  // - 0 - ₹1000 bill: Recommend 1KW Solar System
  // - ₹1000 - ₹2500 bill: Recommend 2KW Solar System
  // - ₹2500 - ₹4500 bill: Recommend 3KW Solar System
  // - ₹4500 - ₹7000 bill: Recommend 5KW Solar System
  // - ₹7000+ bill: Recommend 10KW Solar System
  let recommendedCapacityKw = 3;
  if (monthlyBill <= 1000) {
    recommendedCapacityKw = 1;
  } else if (monthlyBill <= 2500) {
    recommendedCapacityKw = 2;
  } else if (monthlyBill <= 4500) {
    recommendedCapacityKw = 3;
  } else if (monthlyBill <= 7000) {
    recommendedCapacityKw = 5;
  } else {
    recommendedCapacityKw = 10;
  }

  // Get panel specs
  const spec = PANEL_SPECS[panelType] || PANEL_SPECS.mono_perc;
  const finalCapacityKw = recommendedCapacityKw;

  // Total panels count based on wattage
  const finalPanelsCount = Math.ceil((finalCapacityKw * 1000) / spec.wattage);
  // Unobstructed area required: ~100 Sq Ft per kW
  const finalRequiredAreaSqFt = finalCapacityKw * 100;

  // 2. Cost calculations
  const costPerKw = spec.costPerKw;
  const baseCost = finalCapacityKw * costPerKw;
  // Make total cost estimate highly stable
  const totalCostMin = Math.round(baseCost * 0.98);
  const totalCostMax = Math.round(baseCost * 1.02);

  // 3. Central Subsidy (CFA) - PM Surya Ghar Muft Bijli Yojana
  // - 1 kW: Rs. 30,000
  // - 2 kW: Rs. 60,000
  // - 3 kW or higher: Rs. 78,000 max
  let centralSubsidy = 0;
  if (finalCapacityKw === 1) {
    centralSubsidy = 30000;
  } else if (finalCapacityKw === 2) {
    centralSubsidy = 60000;
  } else if (finalCapacityKw >= 3) {
    centralSubsidy = 78000;
  }

  // 4. Uttar Pradesh State Subsidy
  // Rs. 15,000 per kW, max capped at Rs. 30,000
  let stateSubsidy = finalCapacityKw * 15000;
  if (stateSubsidy > 30000) {
    stateSubsidy = 30000;
  }

  const totalSubsidy = centralSubsidy + stateSubsidy;

  // 5. Net Cost
  const netCostMin = Math.max(0, totalCostMin - totalSubsidy);
  const netCostMax = Math.max(0, totalCostMax - totalSubsidy);

  // 6. Savings and Generation
  // - 1KW = 120 units/month
  // - 2KW = 240 units/month
  // - 3KW = 360 units/month
  // - 5KW = 600 units/month
  // - 10KW = 1200 units/month
  const monthlyGenerationKwh = finalCapacityKw * 120;
  const dailyGenerationKwh = monthlyGenerationKwh / 30;
  const yearlyGenerationKwh = monthlyGenerationKwh * 12;

  // Tariff is Rs 7.5 per kWh in UP.
  // Savings should be practical but not exceed the bill.
  const monthlySavingsRs = Math.round(Math.min(monthlyBill, monthlyGenerationKwh * 7.5));
  const yearlySavingsRs = monthlySavingsRs * 12;

  // Payback period in years
  const avgNetCost = (netCostMin + netCostMax) / 2;
  const paybackYears = Number((avgNetCost / (yearlySavingsRs || 1)).toFixed(1));

  // 25 Years lifetime savings with a realistic 3.0% annual tariff inflation
  let lifetimeSavings25Yrs = 0;
  let currentYearSaving = yearlySavingsRs;
  for (let i = 0; i < 25; i++) {
    lifetimeSavings25Yrs += currentYearSaving;
    currentYearSaving *= 1.03;
  }
  lifetimeSavings25Yrs = Math.round(lifetimeSavings25Yrs);

  // 7. Environmental Impact
  // 1 kWh solar = ~0.82 kg of CO2 reduced
  const co2SavedTons = Number(((yearlyGenerationKwh * 0.82) / 1000).toFixed(2));
  // 1 mature tree absorbs ~22kg CO2 per year
  const treesPlantedEquivalent = Math.round((co2SavedTons * 1000) / 22);

  return {
    recommendedCapacityKw: finalCapacityKw,
    panelsCount: finalPanelsCount,
    panelWattage: spec.wattage,
    requiredAreaSqFt: finalRequiredAreaSqFt,
    costPerKw,
    totalCostMin,
    totalCostMax,
    centralSubsidy,
    stateSubsidy,
    totalSubsidy,
    netCostMin,
    netCostMax,
    dailyGenerationKwh,
    monthlyGenerationKwh,
    yearlyGenerationKwh,
    monthlySavingsRs,
    yearlySavingsRs,
    paybackYears,
    lifetimeSavings25Yrs,
    co2SavedTons,
    treesPlantedEquivalent
  };
}
