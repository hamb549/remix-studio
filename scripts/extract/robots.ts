import { USER_AGENT } from "./browser";

type Rule = { allow: boolean; path: string };

/**
 * Minimal robots.txt reader: the `*` group plus a group that names our
 * user agent. Longest matching rule wins; equal length means allow.
 */
export async function robotsAllows(target: string): Promise<{ allowed: boolean; reason: string }> {
  const url = new URL(target);
  const robotsUrl = `${url.origin}/robots.txt`;

  let text = "";
  try {
    const response = await fetch(robotsUrl, {
      headers: { "user-agent": USER_AGENT },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      return { allowed: true, reason: `no robots.txt (${response.status})` };
    }
    text = await response.text();
  } catch {
    return { allowed: true, reason: "robots.txt could not be read; treated as allowed" };
  }

  const groups: { agents: string[]; rules: Rule[] }[] = [];
  let current: { agents: string[]; rules: Rule[] } | null = null;
  let expectingAgents = false;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) continue;
    const [keyRaw, ...rest] = line.split(":");
    const key = keyRaw.trim().toLowerCase();
    const value = rest.join(":").trim();

    if (key === "user-agent") {
      if (!expectingAgents || !current) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
      expectingAgents = true;
      continue;
    }

    expectingAgents = false;
    if (!current) continue;
    if (key === "allow") current.rules.push({ allow: true, path: value });
    if (key === "disallow" && value) current.rules.push({ allow: false, path: value });
  }

  const ourAgent = "remixstudioextractor";
  const group =
    groups.find((g) => g.agents.some((agent) => agent !== "*" && ourAgent.includes(agent.replace(/\s+/g, "")))) ??
    groups.find((g) => g.agents.includes("*"));

  if (!group || group.rules.length === 0) {
    return { allowed: true, reason: "robots.txt has no rules for us" };
  }

  const path = `${url.pathname}${url.search}`;
  let winner: Rule | null = null;

  for (const rule of group.rules) {
    const pattern = rule.path.replace(/\*/g, ".*").replace(/\$$/, "$");
    let matches = false;
    try {
      matches = new RegExp(`^${pattern}`).test(path);
    } catch {
      matches = path.startsWith(rule.path);
    }
    if (!matches) continue;
    if (!winner || rule.path.length > winner.path.length) winner = rule;
  }

  if (winner && !winner.allow) {
    return { allowed: false, reason: `robots.txt disallows ${winner.path}` };
  }
  return { allowed: true, reason: "robots.txt allows this path" };
}
