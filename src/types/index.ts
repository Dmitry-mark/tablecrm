export type ProductFormData = {
  name: string;
  description_short: string;
  description_long: string;
  code: string;
  unit: string;          // в форме храним как string, при отправке преобразуем в number
  category: string;      // то же
  cashback_type: "lcard_cashback" | "none"; // пример
  seo_title: string;
  seo_description: string;
  seo_keywords: string;  // в форме строка с запятыми, в API массив
  global_category_id?: number;
  marketplace_price: number;
  chatting_percent: number;
  address: string;
  latitude: number;
  longitude: number;
};

export type ProductApiPayload = {
  name: string;
  type: "product";
  description_short: string;
  description_long: string;
  code: string;
  unit: number;
  category: number;
  cashback_type: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string[];
  global_category_id?: number;
  marketplace_price: number;
  chatting_percent: number;
  address: string;
  latitude: number;
  longitude: number;
};