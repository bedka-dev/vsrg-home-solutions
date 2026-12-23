// src/lib/api.ts
export type LeadPayload = {
  full_name: string;
  email: string | null;
  phone: string;
  property_address: string;
  property_address_2: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  message: string | null;
  sms_opt_in: boolean;
  source: string;
};

/** The backend rejected some fields (HTTP 422). Messages are keyed by payload field name. */
export class LeadValidationError extends Error {
  constructor(public readonly fieldErrors: Partial<Record<keyof LeadPayload, string[]>>) {
    super('Lead submission failed validation');
    this.name = 'LeadValidationError';
  }
}

export async function submitLead(data: LeadPayload): Promise<unknown> {
  const response = await fetch(
    import.meta.env.VITE_BACKEND_API_URL + '/leads',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Without this, older backend versions answer validation errors with a redirect
        Accept: 'application/json',
      },
      body: JSON.stringify(data),
    }
  );

  if (response.status === 422) {
    const body = await response.json().catch(() => null);
    if (body?.errors && typeof body.errors === 'object') {
      throw new LeadValidationError(body.errors);
    }
  }

  if (!response.ok) {
    throw new Error(`Failed to submit lead (HTTP ${response.status})`);
  }

  return response.json();
}
