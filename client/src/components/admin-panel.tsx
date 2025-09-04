import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Plus, Edit, Trash2, Coffee, List, DollarSign, BarChart, Settings } from "lucide-react";
import EditItemModal from "./edit-item-modal";
import AddCategoryModal from "./add-category-modal";
import EditCategoryModal from "./edit-category-modal";
import ChangePasswordModal from "./change-password-modal";
import type { MenuItemWithCategory, Category } from "@shared/schema";

interface Stats {
  totalCategories: number;
  totalItems: number;
  activeItems: number;
  avgPrice: number;
}

export default function AdminPanel() {
  const [selectedTab, setSelectedTab] = useState("dashboard");
  const [editingItem, setEditingItem] = useState<MenuItemWithCategory | null>(null);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const { data: stats, isLoading: statsLoading } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const { data: menuItems, isLoading: itemsLoading, refetch: refetchItems } = useQuery<MenuItemWithCategory[]>({
    queryKey: ["/api/menu-items"],
  });

  const { data: categories, isLoading: categoriesLoading, refetch: refetchCategories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const filteredItems = menuItems?.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || item.categoryId === filterCategory;
    return matchesSearch && matchesCategory;
  }) || [];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const deleteItemMutation = useMutation({
    mutationFn: async (itemId: string) => {
      return apiRequest("DELETE", `/api/menu-items/${itemId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/menu-items"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
    },
  });

  const toggleAvailabilityMutation = useMutation({
    mutationFn: async ({ itemId, isAvailable }: { itemId: string; isAvailable: boolean }) => {
      return apiRequest("PUT", `/api/menu-items/${itemId}`, { isAvailable });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/menu-items"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
    },
  });

  const handleDeleteItem = (itemId: string) => {
    if (confirm("آیا از حذف این آیتم اطمینان دارید؟")) {
      deleteItemMutation.mutate(itemId);
    }
  };

  const handleToggleAvailability = (itemId: string, isAvailable: boolean) => {
    toggleAvailabilityMutation.mutate({ itemId, isAvailable });
  };

  if (statsLoading || itemsLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">در حال بارگذاری پنل مدیریت...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* View Toggle */}
      <div className="fixed top-4 left-4 z-50">
        <div className="bg-card border border-border rounded-3xl p-1 shadow-lg">
          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              data-testid="button-customer-view"
            >
              نمای مشتری
            </Button>
          </Link>
          <Button
            variant="default"
            size="sm"
            className="bg-primary text-primary-foreground"
            data-testid="button-admin-view"
          >
            پنل مدیریت
          </Button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className="admin-sidebar w-64 min-h-screen text-primary shadow-xl">
          <div className="p-6">
            <h2 className="text-xl font-bold mb-8 text-center" data-testid="text-admin-title">پنل مدیریت منو</h2>
            
            <nav className="space-y-2">
              <Button
                onClick={() => setSelectedTab("dashboard")}
                variant="ghost"
                className={`w-full justify-start gap-3 text-primary hover:bg-primary/10 ${
                  selectedTab === "dashboard" ? "bg-primary/20" : ""
                }`}
                data-testid="button-dashboard-tab"
              >
                <BarChart className="h-4 w-4" />
                داشبورد
              </Button>
              <Button
                onClick={() => setSelectedTab("categories")}
                variant="ghost"
                className={`w-full justify-start gap-3 text-primary hover:bg-primary/10 ${
                  selectedTab === "categories" ? "bg-primary/20" : ""
                }`}
                data-testid="button-categories-tab"
              >
                <List className="h-4 w-4" />
                دسته‌بندی‌ها
              </Button>
              <Button
                onClick={() => setSelectedTab("items")}
                variant="ghost"
                className={`w-full justify-start gap-3 text-primary hover:bg-primary/10 ${
                  selectedTab === "items" ? "bg-primary/20" : ""
                }`}
                data-testid="button-items-tab"
              >
                <Coffee className="h-4 w-4" />
                آیتم‌های منو
              </Button>
              <Button
                onClick={() => setSelectedTab("pricing")}
                variant="ghost"
                className={`w-full justify-start gap-3 text-primary hover:bg-primary/10 ${
                  selectedTab === "pricing" ? "bg-primary/20" : ""
                }`}
                data-testid="button-pricing-tab"
              >
                <DollarSign className="h-4 w-4" />
                مدیریت قیمت
              </Button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-background">
          {/* Header */}
          <header className="bg-card border-b border-border px-6 py-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-foreground" data-testid="text-management-title">مدیریت منو کافه</h1>
                <p className="text-muted-foreground text-sm mt-1">آیتم‌ها و دسته‌بندی‌های منو را مدیریت کنید</p>
              </div>
              
              <div className="flex items-center gap-4">
                <Button 
                  onClick={() => setShowChangePassword(true)}
                  variant="outline"
                  className="text-primary border-primary hover:bg-primary hover:text-primary-foreground rounded-full"
                  data-testid="button-change-password"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  تغییر رمز عبور
                </Button>
                <Button 
                  onClick={() => setEditingItem({} as MenuItemWithCategory)}
                  className="floating-btn text-primary-foreground shadow-lg hover:shadow-xl"
                  data-testid="button-add-item"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  افزودن آیتم جدید
                </Button>
                <Button 
                  onClick={() => setShowAddCategory(true)}
                  className="bg-secondary text-secondary-foreground shadow-lg hover:shadow-xl"
                  data-testid="button-add-category"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  دسته‌بندی جدید
                </Button>
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <div className="p-6">
            {selectedTab === "dashboard" && (
              <div className="space-y-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm">کل آیتم‌ها</p>
                          <p className="text-2xl font-bold text-foreground" data-testid="text-total-items">
                            {stats?.totalItems || 0}
                          </p>
                        </div>
                        <div className="bg-primary/20 p-3 rounded-full">
                          <Coffee className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm">دسته‌بندی‌ها</p>
                          <p className="text-2xl font-bold text-foreground" data-testid="text-total-categories">
                            {stats?.totalCategories || 0}
                          </p>
                        </div>
                        <div className="bg-secondary/20 p-3 rounded-full">
                          <List className="h-4 w-4 text-secondary" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm">آیتم‌های فعال</p>
                          <p className="text-2xl font-bold text-foreground" data-testid="text-active-items">
                            {stats?.activeItems || 0}
                          </p>
                        </div>
                        <div className="bg-accent/20 p-3 rounded-full">
                          <BarChart className="h-4 w-4 text-accent" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm">میانگین قیمت</p>
                          <p className="text-2xl font-bold text-foreground" data-testid="text-avg-price">
                            {stats ? formatPrice(stats.avgPrice) : '0 تومان'}
                          </p>
                        </div>
                        <div className="bg-primary/20 p-3 rounded-full">
                          <DollarSign className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {selectedTab === "items" && (
              <Card>
                <CardHeader>
                  <CardTitle>مدیریت آیتم‌های منو</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Search and Filter */}
                  <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="flex-1">
                      <Input
                        placeholder="جستجو در آیتم‌های منو..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full"
                        data-testid="input-search-items"
                      />
                    </div>
                    
                    <Select value={filterCategory} onValueChange={setFilterCategory}>
                      <SelectTrigger className="w-48" data-testid="select-filter-category">
                        <SelectValue placeholder="همه دسته‌بندی‌ها" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">همه دسته‌بندی‌ها</SelectItem>
                        {categories?.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Items Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-right py-3 px-4 font-semibold text-foreground">نام آیتم</th>
                          <th className="text-right py-3 px-4 font-semibold text-foreground">دسته‌بندی</th>
                          <th className="text-right py-3 px-4 font-semibold text-foreground">قیمت</th>
                          <th className="text-right py-3 px-4 font-semibold text-foreground">وضعیت</th>
                          <th className="text-right py-3 px-4 font-semibold text-foreground">عملیات</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredItems.map((item) => (
                          <tr key={item.id} className="border-b border-border hover:bg-muted/30 transition-colors" data-testid={`row-item-${item.id}`}>
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                                  {item.imageUrl ? (
                                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                  ) : (
                                    <Coffee className="h-4 w-4 text-primary" />
                                  )}
                                </div>
                                <div>
                                  <p className="font-medium text-foreground" data-testid={`text-item-name-${item.id}`}>
                                    {item.name}
                                  </p>
                                  <p className="text-xs text-muted-foreground truncate max-w-40">
                                    {item.description}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-muted-foreground" data-testid={`text-item-category-${item.id}`}>
                              {item.category.name}
                            </td>
                            <td className="py-4 px-4 text-foreground font-medium" data-testid={`text-item-price-${item.id}`}>
                              {formatPrice(item.price)}
                            </td>
                            <td className="py-4 px-4">
                              <Badge variant={item.isAvailable ? "default" : "secondary"} data-testid={`badge-item-status-${item.id}`}>
                                {item.isAvailable ? "فعال" : "غیرفعال"}
                              </Badge>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setEditingItem(item)}
                                  className="text-primary hover:text-primary/80"
                                  data-testid={`button-edit-${item.id}`}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-destructive hover:text-destructive/80"
                                  onClick={() => handleDeleteItem(item.id)}
                                  data-testid={`button-delete-${item.id}`}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                                <Switch 
                                  checked={item.isAvailable}
                                  onCheckedChange={(checked) => handleToggleAvailability(item.id, checked)}
                                  className="data-[state=checked]:bg-primary"
                                  data-testid={`switch-available-${item.id}`}
                                />
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}

            {selectedTab === "categories" && (
              <Card>
                <CardHeader>
                  <CardTitle>مدیریت دسته‌بندی‌ها</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {categories?.map((category) => (
                      <Card key={category.id} className="border-2 rounded-3xl" data-testid={`card-category-${category.id}`}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="bg-primary/20 p-2 rounded-2xl">
                                <i className={`${category.icon} text-primary`}></i>
                              </div>
                              <h3 className="font-semibold text-foreground" data-testid={`text-category-name-${category.id}`}>
                                {category.name}
                              </h3>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-primary hover:text-primary/80"
                                onClick={() => setEditingCategory(category)}
                                data-testid={`button-edit-category-${category.id}`}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {menuItems?.filter(item => item.categoryId === category.id).length || 0} آیتم
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {selectedTab === "pricing" && (
              <Card>
                <CardHeader>
                  <CardTitle>مدیریت قیمت‌ها</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {menuItems?.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 border border-border rounded-3xl" data-testid={`pricing-item-${item.id}`}>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-muted rounded-2xl flex items-center justify-center overflow-hidden">
                            {item.imageUrl ? (
                              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                            ) : (
                              <Coffee className="h-4 w-4 text-primary" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-medium text-foreground">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">{item.category.name}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <Input
                            type="number"
                            value={item.price}
                            className="w-32 text-left"
                            data-testid={`input-price-${item.id}`}
                          />
                          <span className="text-sm text-muted-foreground">تومان</span>
                          <Button size="sm" data-testid={`button-save-price-${item.id}`}>
                            ذخیره
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      {editingItem && (
        <EditItemModal
          item={editingItem}
          categories={categories || []}
          onClose={() => setEditingItem(null)}
          onSave={() => {
            setEditingItem(null);
            refetchItems();
          }}
        />
      )}

      {showAddCategory && (
        <AddCategoryModal
          onClose={() => setShowAddCategory(false)}
          onSave={() => {
            setShowAddCategory(false);
            refetchCategories();
          }}
        />
      )}

      {editingCategory && (
        <EditCategoryModal
          category={editingCategory}
          onClose={() => setEditingCategory(null)}
          onSave={() => {
            setEditingCategory(null);
            refetchCategories();
          }}
        />
      )}

      {showChangePassword && (
        <ChangePasswordModal
          onClose={() => setShowChangePassword(false)}
        />
      )}
    </div>
  );
}
