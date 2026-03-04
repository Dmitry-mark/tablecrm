"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createProduct } from "@/app/actions";
import { ProductFormData, ProductApiPayload } from "@/types";
import { UNITS, CATEGORIES } from "@/lib/constants";
import ProductPreview from "./ProductPreview";

// Схема валидации Zod
const formSchema = z.object({
  name: z.string().min(1, "Обязательное поле"),
  description_short: z.string().optional(),
  description_long: z.string().optional(),
  code: z.string().min(1, "Обязательное поле"),
  unit: z.string().min(1, "Выберите единицу измерения"),
  category: z.string().min(1, "Выберите категорию"),
  cashback_type: z.enum(["lcard_cashback", "none"]).default("lcard_cashback"),
  seo_title: z.string().optional(),
  seo_description: z.string().optional(),
  seo_keywords: z.string().optional(),
  marketplace_price: z.coerce.number().min(0, "Цена должна быть >= 0"),
  chatting_percent: z.coerce.number().min(0).max(100).optional(),
  address: z.string().min(1, "Обязательное поле"),
  latitude: z.coerce.number(),
  longitude: z.coerce.number(),
});

// Тип на основе схемы
type FormValues = z.infer<typeof formSchema>;

export default function ProductForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewData, setPreviewData] = useState<ProductFormData | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: {
      name: "",
      description_short: "",
      description_long: "",
      code: "",
      unit: "",
      category: "",
      cashback_type: "lcard_cashback",
      seo_title: "",
      seo_description: "",
      seo_keywords: "",
      marketplace_price: 0,
      chatting_percent: 0,
      address: "",
      latitude: 0,
      longitude: 0,
    },
  });

  // Автосохранение в localStorage
  useEffect(() => {
    const saved = localStorage.getItem("productDraft");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        form.reset(parsed);
        toast.success("Черновик восстановлен");
      } catch (e) {
        console.error("Ошибка загрузки черновика");
      }
    }
  }, [form]);

  useEffect(() => {
    const subscription = form.watch((value) => {
      localStorage.setItem("productDraft", JSON.stringify(value));
      setPreviewData(value as ProductFormData);
    });
    return () => subscription.unsubscribe();
  }, [form]);

  // Имитация проверки уникальности артикула
  const checkCodeUnique = async (code: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return code !== "12345";
  };

  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true);

    const isUnique = await checkCodeUnique(values.code);
    if (!isUnique) {
      form.setError("code", { message: "Такой артикул уже существует" });
      setIsSubmitting(false);
      return;
    }

    // Формируем payload для API
    const payload: ProductApiPayload = {
      name: values.name,
      type: "product",
      description_short: values.description_short || "",
      description_long: values.description_long || "",
      code: values.code,
      unit: parseInt(values.unit),
      category: parseInt(values.category),
      cashback_type: values.cashback_type,
      seo_title: values.seo_title || "",
      seo_description: values.seo_description || "",
      seo_keywords: values.seo_keywords
        ? values.seo_keywords.split(",").map((s) => s.trim())
        : [],
      global_category_id: 127,
      marketplace_price: values.marketplace_price,
      chatting_percent: values.chatting_percent || 0,
      address: values.address,
      latitude: values.latitude,
      longitude: values.longitude,
    };

    try {
      const result = await createProduct(payload);
      toast.success("Карточка товара создана!");
      localStorage.removeItem("productDraft");
      form.reset();
    } catch (error: any) {
      toast.error(error.message || "Ошибка при создании");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Приводим form.control к any, чтобы избежать ошибок типов в FormField
  const controlAny = form.control as any;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
      <div className="lg:col-span-2">
        <Form {...form}>
          {/* Используем as any для handleSubmit, чтобы убрать последнюю ошибку */}
          <form onSubmit={form.handleSubmit(onSubmit as any)} className="space-y-8">
            {/* Основная информация */}
            <Card>
              <CardHeader>
                <CardTitle>Основная информация</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={controlAny}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Название товара *</FormLabel>
                      <FormControl>
                        <Input placeholder="Например: Смартфон X" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={controlAny}
                  name="description_short"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Краткое описание</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Краткое описание товара" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={controlAny}
                  name="description_long"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Длинное описание</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Подробное описание" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={controlAny}
                  name="code"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Артикул (код товара) *</FormLabel>
                      <FormControl>
                        <Input placeholder="Например: ABC-123" {...field} />
                      </FormControl>
                      <FormDescription>
                        Уникальный идентификатор товара
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Классификация и цены */}
            <Card>
              <CardHeader>
                <CardTitle>Классификация и цены</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={controlAny}
                    name="unit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Единица измерения *</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Выберите единицу" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {UNITS.map((unit) => (
                              <SelectItem key={unit.id} value={String(unit.id)}>
                                {unit.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={controlAny}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Категория *</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Выберите категорию" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {CATEGORIES.map((cat) => (
                              <SelectItem key={cat.id} value={String(cat.id)}>
                                {cat.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={controlAny}
                  name="marketplace_price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Цена на маркетплейсе *</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={controlAny}
                  name="chatting_percent"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Процент за общение</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.1" {...field} />
                      </FormControl>
                      <FormDescription>
                        Комиссия за переписку с покупателем
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* SEO */}
            <Card>
              <CardHeader>
                <CardTitle>SEO</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={controlAny}
                  name="seo_title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>SEO заголовок</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={controlAny}
                  name="seo_description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>SEO описание</FormLabel>
                      <FormControl>
                        <Textarea {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={controlAny}
                  name="seo_keywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ключевые слова</FormLabel>
                      <FormControl>
                        <Input placeholder="через запятую" {...field} />
                      </FormControl>
                      <FormDescription>
                        Например: смартфон, электроника, распродажа
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Расположение */}
            <Card>
              <CardHeader>
                <CardTitle>Расположение</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={controlAny}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Адрес *</FormLabel>
                      <FormControl>
                        <Input placeholder="Введите адрес" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={controlAny}
                    name="latitude"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Широта</FormLabel>
                        <FormControl>
                          <Input type="number" step="any" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={controlAny}
                    name="longitude"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Долгота</FormLabel>
                        <FormControl>
                          <Input type="number" step="any" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    toast.info("Демо-режим: здесь будет автозаполнение координат");
                  }}
                >
                  Определить координаты по адресу
                </Button>
              </CardContent>
            </Card>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Сохранение..." : "Создать карточку"}
            </Button>
          </form>
        </Form>
      </div>

      {/* Блок предпросмотра */}
      <div className="lg:col-span-1">
        {previewData && <ProductPreview data={previewData} />}
      </div>
    </div>
  );
}