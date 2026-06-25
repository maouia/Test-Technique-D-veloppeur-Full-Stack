import type {
  Client,
  ClientOption,
  ClientPayload,
  Opportunity,
  OpportunityPayload,
  OpportunityStage,
  PaginatedOpportunities,
  PipelineSummary,
  ClientType,
} from "./types";

function getApiUrl() {
  if (typeof window === "undefined") {
    return process.env.API_URL ?? "http://localhost:3000";
  }

  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";
}

type ListParams = {
  stage?: OpportunityStage;
  clientType?: ClientType;
  page?: string;
  pageSize?: string;
};

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const apiUrl = getApiUrl();

  const response = await fetch(`${apiUrl}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    const message =
      error && typeof error.message === "string"
        ? error.message
        : "Request failed";

    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export function getOpportunities(params: ListParams) {
  const searchParams = new URLSearchParams();

  if (params.stage) searchParams.set("stage", params.stage);
  if (params.clientType) searchParams.set("clientType", params.clientType);
  if (params.page) searchParams.set("page", params.page);
  if (params.pageSize) searchParams.set("pageSize", params.pageSize);

  const query = searchParams.toString();

  return apiFetch<PaginatedOpportunities>(
    `/opportunities${query ? `?${query}` : ""}`,
  );
}

export function getOpportunity(id: string) {
  return apiFetch<Opportunity>(`/opportunities/${id}`);
}

export function createOpportunity(payload: OpportunityPayload) {
  return apiFetch<Opportunity>("/opportunities", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateOpportunity(id: string, payload: OpportunityPayload) {
  return apiFetch<Opportunity>(`/opportunities/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deleteOpportunity(id: string) {
  return apiFetch<void>(`/opportunities/${id}`, {
    method: "DELETE",
  });
}

export function getPipelineSummary() {
  return apiFetch<PipelineSummary>("/pipeline/summary");
}

export function getClients() {
  return apiFetch<ClientOption[]>("/clients");
}

export function getClient(id: string) {
  return apiFetch<Client>(`/clients/${id}`);
}

export function createClient(payload: ClientPayload) {
  return apiFetch<Client>("/clients", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateClient(id: string, payload: ClientPayload) {
  return apiFetch<Client>(`/clients/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}
