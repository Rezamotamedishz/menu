import { type Category, type InsertCategory, type MenuItem, type InsertMenuItem, type MenuItemWithCategory, type CategoryWithItems } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, updates: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;
  
  // Menu Items
  getMenuItems(): Promise<MenuItem[]>;
  getMenuItemById(id: string): Promise<MenuItem | undefined>;
  getMenuItemsByCategory(categoryId: string): Promise<MenuItem[]>;
  getMenuItemsWithCategory(): Promise<MenuItemWithCategory[]>;
  getCategoriesWithItems(): Promise<CategoryWithItems[]>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  updateMenuItem(id: string, updates: Partial<InsertMenuItem>): Promise<MenuItem | undefined>;
  deleteMenuItem(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private categories: Map<string, Category>;
  private menuItems: Map<string, MenuItem>;

  constructor() {
    this.categories = new Map();
    this.menuItems = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Create default categories
    const hotDrinks: Category = {
      id: randomUUID(),
      name: "نوشیدنی‌های گرم",
      icon: "fas fa-coffee",
      orderIndex: 0,
      createdAt: new Date(),
    };

    const coldDrinks: Category = {
      id: randomUUID(),
      name: "نوشیدنی‌های سرد",
      icon: "fas fa-glass-water",
      orderIndex: 1,
      createdAt: new Date(),
    };

    const desserts: Category = {
      id: randomUUID(),
      name: "کیک و دسر",
      icon: "fas fa-birthday-cake",
      orderIndex: 2,
      createdAt: new Date(),
    };

    const meals: Category = {
      id: randomUUID(),
      name: "صبحانه و ناهار",
      icon: "fas fa-utensils",
      orderIndex: 3,
      createdAt: new Date(),
    };

    this.categories.set(hotDrinks.id, hotDrinks);
    this.categories.set(coldDrinks.id, coldDrinks);
    this.categories.set(desserts.id, desserts);
    this.categories.set(meals.id, meals);

    // Create sample menu items
    const sampleItems: MenuItem[] = [
      {
        id: randomUUID(),
        name: "اسپرسو کلاسیک",
        description: "قهوه‌ای غلیظ و عطرآگین تهیه شده از بهترین دانه‌های قهوه ایتالیایی",
        price: 45000,
        categoryId: hotDrinks.id,
        imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        isAvailable: true,
        orderIndex: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "کاپوچینو هنری",
        description: "ترکیبی هماهنگ از اسپرسو، شیر بخارپز و کف شیر با هنر لته آرت",
        price: 55000,
        categoryId: hotDrinks.id,
        imageUrl: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        isAvailable: true,
        orderIndex: 1,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "قهوه ترک سنتی",
        description: "قهوه‌ای اصیل و سنتی با طعمی منحصر به فرد، همراه با شیرینی محلی",
        price: 38000,
        categoryId: hotDrinks.id,
        imageUrl: "https://images.unsplash.com/photo-1497636577773-f1231844b336?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        isAvailable: true,
        orderIndex: 2,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "آیس کافی کارامل",
        description: "قهوه سرد با خامه و سس کارامل خانگی، مناسب روزهای گرم",
        price: 62000,
        categoryId: coldDrinks.id,
        imageUrl: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        isAvailable: true,
        orderIndex: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "اسموتی میوه‌ای طبیعی",
        description: "ترکیبی از میوه‌های تازه فصل با شیر بادام و عسل طبیعی",
        price: 48000,
        categoryId: coldDrinks.id,
        imageUrl: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        isAvailable: true,
        orderIndex: 1,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "کیک شکلاتی خانگی",
        description: "کیک شکلاتی مرطوب با کرم شکلات تلخ و تزئین میوه‌های تازه",
        price: 75000,
        categoryId: desserts.id,
        imageUrl: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        isAvailable: true,
        orderIndex: 0,
        createdAt: new Date(),
      },
    ];

    sampleItems.forEach(item => {
      this.menuItems.set(item.id, item);
    });
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values()).sort((a, b) => a.orderIndex - b.orderIndex);
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = {
      ...insertCategory,
      id,
      createdAt: new Date(),
      icon: insertCategory.icon || "fas fa-utensils",
      orderIndex: insertCategory.orderIndex || 0,
    };
    this.categories.set(id, category);
    return category;
  }

  async updateCategory(id: string, updates: Partial<InsertCategory>): Promise<Category | undefined> {
    const existing = this.categories.get(id);
    if (!existing) return undefined;

    const updated: Category = { ...existing, ...updates };
    this.categories.set(id, updated);
    return updated;
  }

  async deleteCategory(id: string): Promise<boolean> {
    // Also delete all menu items in this category
    const itemsToDelete = Array.from(this.menuItems.values()).filter(item => item.categoryId === id);
    itemsToDelete.forEach(item => this.menuItems.delete(item.id));
    
    return this.categories.delete(id);
  }

  // Menu Items
  async getMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).sort((a, b) => a.orderIndex - b.orderIndex);
  }

  async getMenuItemById(id: string): Promise<MenuItem | undefined> {
    return this.menuItems.get(id);
  }

  async getMenuItemsByCategory(categoryId: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values())
      .filter(item => item.categoryId === categoryId)
      .sort((a, b) => a.orderIndex - b.orderIndex);
  }

  async getMenuItemsWithCategory(): Promise<MenuItemWithCategory[]> {
    const items = await this.getMenuItems();
    const categories = await this.getCategories();
    const categoryMap = new Map(categories.map(cat => [cat.id, cat]));

    return items.map(item => ({
      ...item,
      category: categoryMap.get(item.categoryId)!,
    }));
  }

  async getCategoriesWithItems(): Promise<CategoryWithItems[]> {
    const categories = await this.getCategories();
    const items = await this.getMenuItems();

    return categories.map(category => ({
      ...category,
      items: items.filter(item => item.categoryId === category.id),
    }));
  }

  async createMenuItem(insertMenuItem: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const menuItem: MenuItem = {
      ...insertMenuItem,
      id,
      createdAt: new Date(),
      orderIndex: insertMenuItem.orderIndex || 0,
      isAvailable: insertMenuItem.isAvailable ?? true,
      imageUrl: insertMenuItem.imageUrl || null,
    };
    this.menuItems.set(id, menuItem);
    return menuItem;
  }

  async updateMenuItem(id: string, updates: Partial<InsertMenuItem>): Promise<MenuItem | undefined> {
    const existing = this.menuItems.get(id);
    if (!existing) return undefined;

    const updated: MenuItem = { ...existing, ...updates };
    this.menuItems.set(id, updated);
    return updated;
  }

  async deleteMenuItem(id: string): Promise<boolean> {
    return this.menuItems.delete(id);
  }
}

export const storage = new MemStorage();
