import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Image } from "lucide-react";
import ImageGalleryModal from "./image-gallery-modal";
import type { MenuItemWithCategory, Category } from "@shared/schema";

const formSchema = z.object({
  name: z.string().min(1, "نام آیتم الزامی است"),
  price: z.number().min(1, "قیمت باید بیشتر از صفر باشد"),
  discountPercent: z.number().min(0).max(100).default(0),
  categoryId: z.string().min(1, "دسته‌بندی الزامی است"),
  imageUrl: z.string().optional(),
  isAvailable: z.boolean(),
  orderIndex: z.number().default(0),
});

type FormData = z.infer<typeof formSchema>;

interface EditItemModalProps {
  item: MenuItemWithCategory;
  categories: Category[];
  onClose: () => void;
  onSave: () => void;
}

export default function EditItemModal({ item, categories, onClose, onSave }: EditItemModalProps) {
  const { toast } = useToast();
  const isNew = !item.id;
  const [showImageGallery, setShowImageGallery] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: item.name || "",
      price: item.price || 0,
      discountPercent: item.discountPercent || 0,
      categoryId: item.categoryId || "",
      imageUrl: item.imageUrl || "",
      isAvailable: item.isAvailable ?? true,
      orderIndex: item.orderIndex || 0,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("POST", "/api/menu-items", data);
    },
    onSuccess: () => {
      toast({
        title: "موفقیت",
        description: "آیتم جدید با موفقیت اضافه شد",
      });
      onSave();
    },
    onError: () => {
      toast({
        title: "خطا",
        description: "خطا در ایجاد آیتم جدید",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("PUT", `/api/menu-items/${item.id}`, data);
    },
    onSuccess: () => {
      toast({
        title: "موفقیت", 
        description: "آیتم با موفقیت بروزرسانی شد",
      });
      onSave();
    },
    onError: () => {
      toast({
        title: "خطا",
        description: "خطا در بروزرسانی آیتم",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    if (isNew) {
      createMutation.mutate(data);
    } else {
      updateMutation.mutate(data);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="modal-edit-item">
        <DialogHeader>
          <DialogTitle data-testid="text-modal-title">
            {isNew ? "افزودن آیتم جدید" : "ویرایش آیتم منو"}
          </DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نام آیتم</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-item-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="categoryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>دسته‌بندی</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-item-category">
                          <SelectValue placeholder="انتخاب دسته‌بندی" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>قیمت (تومان)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                        data-testid="input-item-price"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="discountPercent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>تخفیف (%)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                        data-testid="input-item-discount"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="isAvailable"
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-end">
                    <FormLabel>وضعیت</FormLabel>
                    <div className="flex items-center gap-3">
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="data-[state=checked]:bg-primary"
                          data-testid="switch-item-available"
                        />
                      </FormControl>
                      <span className="text-sm text-foreground">فعال</span>
                    </div>
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>تصویر محصول</FormLabel>
                  <div className="space-y-3">
                    <FormControl>
                      <Input
                        placeholder="https://example.com/image.jpg"
                        {...field}
                        data-testid="input-item-image"
                        className="rounded-full"
                      />
                    </FormControl>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowImageGallery(true)}
                      className="w-full rounded-full"
                      data-testid="button-open-gallery"
                    >
                      <Image className="h-4 w-4 mr-2" />
                      انتخاب از گالری
                    </Button>
                    {field.value && (
                      <div className="rounded-3xl overflow-hidden border border-border max-w-xs">
                        <img
                          src={field.value}
                          alt="پیش‌نمایش"
                          className="w-full h-32 object-cover"
                        />
                      </div>
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex items-center justify-end gap-4 pt-6">
              <Button type="button" variant="outline" onClick={onClose} data-testid="button-cancel">
                انصراف
              </Button>
              <Button 
                type="submit" 
                disabled={createMutation.isPending || updateMutation.isPending}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-save-item"
              >
                {createMutation.isPending || updateMutation.isPending ? "در حال ذخیره..." : "ذخیره تغییرات"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
      
      {showImageGallery && (
        <ImageGalleryModal
          onSelect={(imageUrl) => {
            form.setValue("imageUrl", imageUrl);
            setShowImageGallery(false);
          }}
          onClose={() => setShowImageGallery(false)}
        />
      )}
    </Dialog>
  );
}
