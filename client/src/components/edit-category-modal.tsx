import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Category } from "@shared/schema";

const formSchema = z.object({
  name: z.string().min(1, "نام دسته‌بندی الزامی است"),
  icon: z.string().min(1, "آیکون الزامی است"),
  orderIndex: z.number().default(0),
});

type FormData = z.infer<typeof formSchema>;

interface EditCategoryModalProps {
  category: Category;
  onClose: () => void;
  onSave: () => void;
}

const iconOptions = [
  { value: "fas fa-coffee", label: "قهوه" },
  { value: "fas fa-glass-water", label: "نوشیدنی سرد" },
  { value: "fas fa-birthday-cake", label: "کیک" },
  { value: "fas fa-utensils", label: "غذا" },
  { value: "fas fa-ice-cream", label: "بستنی" },
  { value: "fas fa-cookie-bite", label: "شیرینی" },
  { value: "fas fa-wine-glass", label: "نوشیدنی" },
  { value: "fas fa-bread-slice", label: "نان" },
];

export default function EditCategoryModal({ category, onClose, onSave }: EditCategoryModalProps) {
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: category.name,
      icon: category.icon,
      orderIndex: category.orderIndex,
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("PUT", `/api/categories/${category.id}`, data);
    },
    onSuccess: () => {
      toast({
        title: "موفقیت",
        description: "دسته‌بندی با موفقیت بروزرسانی شد",
      });
      onSave();
    },
    onError: () => {
      toast({
        title: "خطا",
        description: "خطا در بروزرسانی دسته‌بندی",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("DELETE", `/api/categories/${category.id}`);
    },
    onSuccess: () => {
      toast({
        title: "موفقیت",
        description: "دسته‌بندی با موفقیت حذف شد",
      });
      onSave();
    },
    onError: () => {
      toast({
        title: "خطا",
        description: "خطا در حذف دسته‌بندی",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    updateMutation.mutate(data);
  };

  const handleDelete = () => {
    if (confirm("آیا از حذف این دسته‌بندی اطمینان دارید؟")) {
      deleteMutation.mutate();
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-md rounded-3xl" data-testid="modal-edit-category">
        <DialogHeader>
          <DialogTitle data-testid="text-edit-category-title">ویرایش دسته‌بندی</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نام دسته‌بندی</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="مثال: نوشیدنی‌های گرم" 
                      {...field} 
                      data-testid="input-edit-category-name"
                      className="rounded-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="icon"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>آیکون</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-edit-category-icon" className="rounded-full">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="rounded-3xl">
                      {iconOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <div className="flex items-center gap-2">
                            <i className={option.value}></i>
                            {option.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="orderIndex"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ترتیب نمایش</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      {...field}
                      onChange={(e) => field.onChange(Number(e.target.value))}
                      data-testid="input-edit-category-order"
                      className="rounded-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex items-center justify-between gap-4 pt-6">
              <Button 
                type="button" 
                variant="destructive" 
                onClick={handleDelete}
                disabled={deleteMutation.isPending}
                data-testid="button-delete-category"
                className="rounded-full"
              >
                {deleteMutation.isPending ? "در حال حذف..." : "حذف"}
              </Button>
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={onClose} data-testid="button-cancel-edit-category" className="rounded-full">
                  انصراف
                </Button>
                <Button 
                  type="submit" 
                  disabled={updateMutation.isPending}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full"
                  data-testid="button-save-edit-category"
                >
                  {updateMutation.isPending ? "در حال ذخیره..." : "ذخیره تغییرات"}
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}