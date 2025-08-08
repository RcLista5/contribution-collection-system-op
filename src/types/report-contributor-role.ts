export interface Contribution {
  collection_id: number;
  collection_date: string; // ISO date string
  deposit_number: string | null;
  reference_crca: string | null;
  reference_cing: string | null;
  contribution_amount: number;
  payment_type_id: number;
  payment_type: string;
  contribution_type_id: number;
  contribution_type: string;
  economic_activity_id: number;
  economic_activity: string;
  institution_id: number;
  institution: string;
  bank_id: number | null;
  bank: string | null;
  account_number: string | null;
  link_deposit: string | null;
  contribution_number: string | null;
  status: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContributorWithContributions {
  contributor_id: number;
  contributor_number: string;
  dni: string;
  full_name: string;
  affiliation_date: string | null;
  role_id: number;
  role: string;
    institution_id: number;
  institution: string;
  mobile_number: string;
  aportes: Contribution[]; 
}

export interface ReportsPDFComplete {
  filters: {
    role_id: number;
    role_name: string;
    start_date: string;
    end_date: string;
  };
  contributors: Array<ContributorWithContributions>;
  generatedAt: string;
}