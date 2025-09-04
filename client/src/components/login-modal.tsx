import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { AlertTriangle } from "lucide-react";

const formSchema = z.object({
  password: z.string().min(1, "رمز عبور الزامی است"),
});

type FormData = z.infer<typeof formSchema>;

interface LoginModalProps {
  onLogin: () => void;
}

export default function LoginModal({ onLogin }: LoginModalProps) {
  const { toast } = useToast();
  const [attempts, setAttempts] = useState(0);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
    },
  });

  const onSubmit = (data: FormData) => {
    if (data.password === "hamidmtd321") {
      toast({
        title: "موفقیت",
        description: "ورود به پنل مدیریت موفقیت‌آمیز بود",
      });
      onLogin();
    } else {
      setAttempts(prev => prev + 1);
      toast({
        title: "خطا",
        description: "رمز عبور نادرست است",
        variant: "destructive",
      });
      form.reset();
    }
  };

  return (
    <Dialog open={true}>
      <DialogContent className="max-w-md" data-testid="modal-login">
        <DialogHeader>
          <DialogTitle className="text-center flex items-center justify-center gap-2" data-testid="text-login-title">
            <AlertTriangle className="h-5 w-5 text-primary" />
            ورود به پنل مدیریت
          </DialogTitle>
        </DialogHeader>
        
        <div className="text-center mb-6">
          <p className="text-muted-foreground text-sm">
            برای دسترسی به پنل مدیریت، لطفاً رمز عبور را وارد کنید
          </p>
          {attempts > 0 && (
            <p className="text-destructive text-xs mt-2">
              تعداد تلاش‌های ناموفق: {attempts}
            </p>
          )}
        </div>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>رمز عبور</FormLabel>
                  <FormControl>
                    <Input 
                      type="password"
                      placeholder="رمز عبور را وارد کنید"
                      {...field} 
                      data-testid="input-admin-password"
                      className="text-center"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-login"
            >
              ورود به پنل مدیریت
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}