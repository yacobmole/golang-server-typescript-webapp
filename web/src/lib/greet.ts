import type { paths } from "../../spec";
import { buildEndpoint } from "./api";

type GreeterPath = "/hello/{name}";
type GreeterEndpoint = paths[GreeterPath]["get"];
export type GreeterSuccess =
  GreeterEndpoint["responses"]["200"]["content"]["application/json"];

export async function greet(
  input: GreeterEndpoint["parameters"],
): Promise<GreeterSuccess> {
  const template = "/hello/{name}" satisfies GreeterPath;

  const url = buildEndpoint(template, input.path);

  const response = await fetch(url, { method: "GET" });
  if (response.status !== 200) {
    throw new Error(`Failed to greet ${input.path.name}`);
  }

  const data = await response.json();
  return data as GreeterSuccess;
}
