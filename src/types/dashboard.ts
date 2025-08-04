export interface IContributionPerProvinceData {
  name: string;
  summary: number;
  data: number[];
}

export interface IContributionPerProvinceYearlySeries {
  name: string;
  data: IContributionPerProvinceData[];
  percentage?: number;
}

export interface IContributionPerProvinceSummary {
  categories: string[];
  series: IContributionPerProvinceYearlySeries[];
}

export interface ISummary {
  total: number;
  percent: number;
  categories: string[];
  series: number[];
}

export interface ITypeContributorSummary {
  label: string;
  value: number;
}
