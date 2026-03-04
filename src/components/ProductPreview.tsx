import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductFormData } from "@/types";

interface ProductPreviewProps {
  data: ProductFormData;
}

export default function ProductPreview({ data }: ProductPreviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Предпросмотр карточки товара</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p><strong>Название:</strong> {data.name || "—"}</p>
        <p><strong>Краткое описание:</strong> {data.description_short || "—"}</p>
        <p><strong>Длинное описание:</strong> {data.description_long || "—"}</p>
        <p><strong>Артикул:</strong> {data.code || "—"}</p>
        <p><strong>Цена:</strong> {data.marketplace_price || "—"} ₽</p>
        <p><strong>Адрес:</strong> {data.address || "—"}</p>
      </CardContent>
    </Card>
  );
}