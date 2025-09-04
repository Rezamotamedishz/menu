import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import MenuItemCard from "./menu-item-card";
import type { CategoryWithItems } from "@shared/schema";

export default function CustomerMenu() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: categoriesWithItems, isLoading } = useQuery<CategoryWithItems[]>({
    queryKey: ["/api/categories/with-items"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">در حال بارگذاری منو...</p>
        </div>
      </div>
    );
  }

  const filteredCategories = categoriesWithItems?.filter(category => 
    selectedCategory === "all" || category.id === selectedCategory
  ) || [];

  return (
    <div className="min-h-screen bg-background">
      {/* View Toggle */}
      <div className="fixed top-4 left-4 z-50">
        <div className="bg-card border border-border rounded-3xl p-1 shadow-lg">
          <Button
            variant="default"
            size="sm"
            className="bg-primary text-primary-foreground"
            data-testid="button-customer-view"
          >
            نمای مشتری
          </Button>
          <Link href="/admin">
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              data-testid="button-admin-view"
            >
              پنل مدیریت
            </Button>
          </Link>
        </div>
      </div>

      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1442975631115-c4f7b05b8a2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
          }}
        ></div>
        
        <div className="relative container mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-foreground font-serif" data-testid="text-cafe-title">
            کافه ماموت
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed" data-testid="text-cafe-description">
            تجربه‌ای فراموش‌نشدنی از طعم‌های اصیل قهوه و دسرهای خانگی در فضایی دنج و آرامش‌بخش
          </p>
        </div>
      </header>

      {/* Category Navigation */}
      <nav className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-6">
          <div className="category-nav flex space-x-1 space-x-reverse overflow-x-auto py-4">
            <Button
              onClick={() => setSelectedCategory("all")}
              variant={selectedCategory === "all" ? "default" : "ghost"}
              size="sm"
              className={`flex-shrink-0 rounded-full ${
                selectedCategory === "all"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
              data-testid="button-category-all"
            >
              همه دسته‌بندی‌ها
            </Button>
            {categoriesWithItems?.map((category) => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                variant={selectedCategory === category.id ? "default" : "ghost"}
                size="sm"
                className={`flex-shrink-0 rounded-full ${
                  selectedCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
                data-testid={`button-category-${category.id}`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </nav>

      {/* Menu Content */}
      <main className="container mx-auto px-6 py-12">
        {filteredCategories.map((category) => (
          <section key={category.id} className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-foreground flex items-center gap-3" data-testid={`text-category-${category.id}`}>
              <i className={`${category.icon} text-primary`}></i>
              {category.name}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.items
                .filter(item => item.isAvailable)
                .map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
