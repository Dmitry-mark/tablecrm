import ProductForm from "@/components/ProductForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8 text-slate-800 dark:text-slate-200">
          Создание карточки товара
        </h1>
        <div className="max-w-7xl mx-auto">
          <ProductForm />
        </div>
      </div>
    </main>
  );
}