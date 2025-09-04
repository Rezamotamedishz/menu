import { useState, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, Upload, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ImageGalleryModalProps {
  onSelect: (imageUrl: string) => void;
  onClose: () => void;
}

// گالری عکس‌های کافه و رستوران
const cafeImages = [
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1497636577773-f1231844b336?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1553530666-ba11a7da3888?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1578374173704-b65b3c9b5e62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1546173159-315724a31696?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
  "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
];

export default function ImageGalleryModal({ onSelect, onClose }: ImageGalleryModalProps) {
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [customUrl, setCustomUrl] = useState<string>("");
  const [uploadedImage, setUploadedImage] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "خطا",
        description: "لطفاً فقط فایل‌های تصویری انتخاب کنید",
        variant: "destructive",
      });
      return;
    }

    // Check file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "خطا",
        description: "حجم فایل نباید بیشتر از ۵ مگابایت باشد",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const result = await response.json();
      const fullUrl = window.location.origin + result.url;
      setUploadedImage(fullUrl);
      setSelectedImage("");
      setCustomUrl("");
      
      toast({
        title: "موفقیت",
        description: "عکس با موفقیت آپلود شد",
      });
    } catch (error) {
      toast({
        title: "خطا",
        description: "خطا در آپلود عکس",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSelect = () => {
    if (uploadedImage) {
      onSelect(uploadedImage);
    } else if (customUrl) {
      onSelect(customUrl);
    } else if (selectedImage) {
      onSelect(selectedImage);
    }
    onClose();
  };

  const clearUploadedImage = () => {
    setUploadedImage("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl" data-testid="modal-image-gallery">
        <DialogHeader>
          <DialogTitle data-testid="text-gallery-title">انتخاب تصویر محصول</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* File Upload */}
          <div>
            <Label>آپلود عکس از دستگاه:</Label>
            <div className="mt-2 space-y-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="w-full rounded-full border-2 border-dashed border-primary/30 hover:border-primary/50 py-8"
                data-testid="button-upload-image"
              >
                <Upload className="h-6 w-6 mr-2" />
                {isUploading ? "در حال آپلود..." : "انتخاب عکس از دستگاه"}
              </Button>
              
              {uploadedImage && (
                <div className="relative rounded-3xl overflow-hidden border border-border max-w-xs">
                  <img
                    src={uploadedImage}
                    alt="عکس آپلود شده"
                    className="w-full h-32 object-cover"
                  />
                  <button
                    onClick={clearUploadedImage}
                    className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1 hover:bg-destructive/80"
                    data-testid="button-clear-uploaded"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Custom URL Input */}
          <div>
            <Label htmlFor="custom-url">یا آدرس تصویر دلخواه را وارد کنید:</Label>
            <Input
              id="custom-url"
              type="url"
              placeholder="https://example.com/image.jpg"
              value={customUrl}
              onChange={(e) => {
                setCustomUrl(e.target.value);
                setSelectedImage("");
                setUploadedImage("");
              }}
              className="mt-2 rounded-full"
              data-testid="input-custom-image-url"
            />
          </div>

          {/* Image Gallery */}
          <div>
            <Label>یا از گالری زیر انتخاب کنید:</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
              {cafeImages.map((imageUrl, index) => (
                <div
                  key={index}
                  className={`relative cursor-pointer transition-all rounded-3xl overflow-hidden border-2 ${
                    selectedImage === imageUrl
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => {
                    setSelectedImage(imageUrl);
                    setCustomUrl("");
                    setUploadedImage("");
                  }}
                  data-testid={`gallery-image-${index}`}
                >
                  <img
                    src={imageUrl}
                    alt={`گزینه تصویر ${index + 1}`}
                    className="w-full h-24 object-cover"
                  />
                  {selectedImage === imageUrl && (
                    <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                      <div className="bg-primary rounded-full p-1">
                        <Check className="h-4 w-4 text-primary-foreground" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Preview */}
          {(selectedImage || customUrl || uploadedImage) && (
            <div>
              <Label>پیش‌نمایش:</Label>
              <div className="mt-2 rounded-3xl overflow-hidden border border-border max-w-xs">
                <img
                  src={uploadedImage || customUrl || selectedImage}
                  alt="پیش‌نمایش"
                  className="w-full h-32 object-cover"
                />
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-4 pt-6">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose} 
              data-testid="button-cancel-gallery"
              className="rounded-full"
            >
              انصراف
            </Button>
            <Button 
              onClick={handleSelect} 
              disabled={!selectedImage && !customUrl && !uploadedImage}
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full"
              data-testid="button-select-image"
            >
              انتخاب تصویر
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}