import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Key } from "lucide-react";

const formSchema = z.object({
  currentPassword: z.string().min(1, "رمز عبور فعلی الزامی است"),
  newPassword: z.string().min(6, "رمز عبور جدید باید حداقل ۶ کاراکتر باشد"),
  confirmPassword: z.string().min(1, "تکرار رمز عبور الزامی است"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "رمز عبور جدید و تکرار آن باید یکسان باشند",
  path: ["confirmPassword"],
});

type FormData = z.infer<typeof formSchema>;

interface ChangePasswordModalProps {
  onClose: () => void;
}

export default function ChangePasswordModal({ onClose }: ChangePasswordModalProps) {
  const { toast } = useToast();
  const [isChanging, setIsChanging] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    // Check current password
    if (data.currentPassword !== "hamidmtd321") {
      toast({
        title: "خطا",
        description: "رمز عبور فعلی نادرست است",
        variant: "destructive",
      });
      return;
    }

    setIsChanging(true);
    
    try {
      // In a real app, this would be an API call to change password
      // For now, we'll just simulate it and show a message
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "موفقیت",
        description: "رمز عبور با موفقیت تغییر کرد. برای امنیت بیشتر، لطفاً مجدداً وارد شوید",
      });
      
      // In a real app, you would update the password in the database
      // and possibly log the user out to force re-login
      onClose();
      
    } catch (error) {
      toast({
        title: "خطا",
        description: "خطا در تغییر رمز عبور",
        variant: "destructive",
      });
    } finally {
      setIsChanging(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-md rounded-3xl" data-testid="modal-change-password">
        <DialogHeader>
          <DialogTitle className="text-center flex items-center justify-center gap-2" data-testid="text-change-password-title">
            <Key className="h-5 w-5 text-primary" />
            تغییر رمز عبور
          </DialogTitle>
        </DialogHeader>
        
        <div className="text-center mb-6">
          <p className="text-muted-foreground text-sm">
            برای تغییر رمز عبور، ابتدا رمز فعلی را وارد کنید
          </p>
        </div>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="currentPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>رمز عبور فعلی</FormLabel>
                  <FormControl>
                    <Input 
                      type="password"
                      placeholder="رمز عبور فعلی را وارد کنید"
                      {...field} 
                      data-testid="input-current-password"
                      className="rounded-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>رمز عبور جدید</FormLabel>
                  <FormControl>
                    <Input 
                      type="password"
                      placeholder="رمز عبور جدید را وارد کنید"
                      {...field} 
                      data-testid="input-new-password"
                      className="rounded-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>تکرار رمز عبور جدید</FormLabel>
                  <FormControl>
                    <Input 
                      type="password"
                      placeholder="رمز عبور جدید را مجدداً وارد کنید"
                      {...field} 
                      data-testid="input-confirm-password"
                      className="rounded-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex items-center justify-end gap-4 pt-6">
              <Button 
                type="button" 
                variant="outline" 
                onClick={onClose} 
                data-testid="button-cancel-password"
                className="rounded-full"
              >
                انصراف
              </Button>
              <Button 
                type="submit" 
                disabled={isChanging}
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full"
                data-testid="button-change-password"
              >
                {isChanging ? "در حال تغییر..." : "تغییر رمز عبور"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}