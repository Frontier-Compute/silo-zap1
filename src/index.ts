// Silo ZAP1 attestation wrapper
// Attest AI agent actions to Zcash via ZAP1

export interface SiloConfig {
  apiUrl?: string; // default: https://pay.frontiercompute.io
  apiKey: string;
  agentId: string;
}

export interface AttestResult {
  leafHash: string;
  verifyUrl: string;
}

async function post(config: SiloConfig, body: object): Promise<AttestResult> {
  const base = config.apiUrl ?? "https://pay.frontiercompute.io";
  const res = await fetch(`${base}/attest`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${config.apiKey}` },
    body: JSON.stringify({ agentId: config.agentId, ...body }),
  });
  if (!res.ok) throw new Error(`attest failed: ${res.status}`);
  const d = await res.json();
  return { leafHash: d.leaf_hash, verifyUrl: `${base}/verify/${d.leaf_hash}` };
}

export async function attestAction(
  config: SiloConfig,
  action: { actionType: string; inputHash: string; outputHash: string }
): Promise<AttestResult> {
  return post(config, { type: "AGENT_ACTION", ...action });
}

export async function attestSession(
  config: SiloConfig,
  session: { action: "start" | "end"; actionCount?: number }
): Promise<AttestResult> {
  return post(config, {
    type: "AGENT_ACTION",
    sessionEvent: session.action,
    actionCount: session.actionCount ?? 0,
  });
}

export async function verifyProof(apiUrl: string, leafHash: string): Promise<unknown> {
  const res = await fetch(`${apiUrl}/verify/${leafHash}/check`);
  if (!res.ok) throw new Error(`verify failed: ${res.status}`);
  return res.json();
}
