import { QuoteCalculation, QuoteInput } from '@/types/quote';

export function calculateQuote({
  hours = 0,
  minutes = 0,
  filamentCost = 0,
  realprice = 0,
  pieces = 0,
  unidPrice = 0,
  extras = [],
}: QuoteInput): QuoteCalculation {
  const totalTimeInHours = Number(hours || 0) + Number(minutes || 0) / 60;

  let costElectricityPerHour = 0;
  let costMaintenancePerHour = 0;
  let costWifiPerHour = 0;
  let fixedGasCost = 0;

  if (totalTimeInHours > 0 && totalTimeInHours <= 3) {
    costElectricityPerHour = 4;
    costMaintenancePerHour = 8;
    costWifiPerHour = 3.5;
    fixedGasCost = 20;
  } else if (totalTimeInHours > 3 && totalTimeInHours < 6) {
    costElectricityPerHour = 3;
    costMaintenancePerHour = 7;
    costWifiPerHour = 2.5;
    fixedGasCost = 15;
  } else if (totalTimeInHours >= 6) {
    costElectricityPerHour = 2;
    costMaintenancePerHour = 6;
    costWifiPerHour = 1.5;
    fixedGasCost = 10;
  }

  const totalDynamicCostPerHour =
    costElectricityPerHour + costMaintenancePerHour + costWifiPerHour;

  const machineCost = totalTimeInHours * totalDynamicCostPerHour;
  const materialCostAdjusted = Number(filamentCost || 0) * 1.25;

  const totalExtras = extras.reduce(
    (sum, extra) => sum + Number(extra.price || 0) * Number(extra.quantity || 0),
    0,
  );

  const baseCostWithOutExtras = machineCost + materialCostAdjusted;
  const baseCost = baseCostWithOutExtras + totalExtras * 1.2 + fixedGasCost;

  const priceTier1 =
    baseCostWithOutExtras * 1.75 + fixedGasCost + totalExtras * 1.2;
  const priceTier2 =
    baseCostWithOutExtras * 2 + fixedGasCost + totalExtras * 1.2;

  const revenue = Number(realprice || 0) - baseCost;

  const piecesCount = Number(pieces || 0);
  const unidCost = piecesCount > 0 ? baseCost / piecesCount : 0;
  const unidRevenue = Number(unidPrice || 0) - unidCost;

  return {
    totalTimeInHours,
    machineCost,
    materialCostAdjusted,
    totalExtras,
    baseCost,
    priceTier1,
    priceTier2,
    revenue,
    unidCost,
    unidRevenue,
  };
}