"use server";

import { ProductApiPayload } from "@/types";

const API_URL = "https://app.tablecrm.com/api/v1/nomenclature/";
const TOKEN = process.env.TABLECRM_TOKEN;

export async function createProduct(data: ProductApiPayload) {
  if (!TOKEN) {
    throw new Error("Токен не найден в переменных окружения");
  }

  const response = await fetch(`${API_URL}?token=${TOKEN}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify([data]), // API ожидает массив
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Ошибка API: ${response.status} ${errorText}`);
  }

  return await response.json();
}