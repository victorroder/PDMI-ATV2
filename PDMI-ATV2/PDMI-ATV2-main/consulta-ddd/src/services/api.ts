import { DddResponse } from "../types/ddd";

export async function fetchDddInfo(ddd: string): Promise<DddResponse> {
  const response = await fetch(`https://brasilapi.com.br/api/ddd/v1/${ddd}`);
    if (!response.ok) {
    throw new Error();
  }
  const data: DddResponse = await response.json();
  return data;
}