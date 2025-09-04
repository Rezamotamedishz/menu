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

const formSchema = z.object({
  name: z.string().min(1, "نام دسته‌بندی الزامی است"),
  icon: z.string().min(1, "آیکون الزامی است"),
  orderIndex: z.number().default(0),
});

type FormData = z.infer<typeof formSchema>;

interface AddCategoryModalProps {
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

export default function AddCategoryModal({ onClose, onSave }: AddCategoryModalProps) {
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      icon: "fas fa-utensils",
      orderIndex: 0,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("POST", "/api/categories", data);
    },
    onSuccess: () => {
      toast({
        title: "موفقیت",
        description: "دسته‌بندی جدید با موفقیت اضافه شد",
      });
      onSave();
    },
    onError: () => {
      toast({
        title: "خطا",
        description: "خطا در ایجاد دسته‌بندی جدید",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    createMutation.mutate(data);
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-testid="modal-add-category">
        <DialogHeader>
          <DialogTitle data-testid="text-add-category-title">افزودن دسته‌بندی جدید</DialogTitle>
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
                      data-testid="input-category-name"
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
                      <SelectTrigger data-testid="select-category-icon">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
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
                      data-testid="input-category-order"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex items-center justify-end gap-4 pt-6">
              <Button type="button" variant="outline" onClick={onClose} data-testid="button-cancel-category">
                انصراف
              </Button>
              <Button 
                type="submit" 
                disabled={createMutation.isPending}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-save-category"
              >
                {createMutation.isPending ? "در حال ذخیره..." : "ذخیره دسته‌بندی"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
