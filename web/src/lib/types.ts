export type ClientType = "COMPANY" | "INDIVIDUAL";

export type OpportunityStage =
  | "LEAD"
  | "QUALIFIED"
  | "PROPOSAL"
  | "NEGOTIATION"
  | "WON"
  | "LOST";

export type Client = {
  id: string;
  type: ClientType;
  email: string | null;
  phone: string | null;
  notes: string | null;
  companyName: string | null;
  companyRegistrationNumber: string | null;
  contactPersonName: string | null;
  firstName: string | null;
  lastName: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ClientOption = {
  id: string;
  type: ClientType;
  label: string | null;
  email: string | null;
  phone: string | null;
};

export type ClientPayload = {
  type: ClientType;
  email: string;
  phone: string;
  notes: string;
  companyName: string;
  companyRegistrationNumber: string;
  contactPersonName: string;
  firstName: string;
  lastName: string;
};

export type Opportunity = {
  id: string;
  title: string;
  amount: number;
  expectedCloseDate: string;
  stage: OpportunityStage;
  lastStageChangeAt: string;
  createdAt: string;
  updatedAt: string;
  isProblematic: boolean;
  problemReasons: string[];
  client: Client;
};

export type PaginatedOpportunities = {
  items: Opportunity[];
  total: number;
  page: number;
  pageSize: number;
};

export type PipelineSummary = {
  totalOpenValue: number;
  openCount: number;
  byStage: Array<{
    stage: OpportunityStage;
    count: number;
    value: number;
  }>;
};

export type OpportunityPayload = {
  title: string;
  amount: number;
  expectedCloseDate: string;
  stage: OpportunityStage;
  clientId: string;
};
