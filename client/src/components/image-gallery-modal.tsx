import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check } from "lucide-react";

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

  const handleSelect = () => {
    if (customUrl) {
      onSelect(customUrl);
    } else if (selectedImage) {
      onSelect(selectedImage);
    }
    onClose();
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl" data-testid="modal-image-gallery">
        <DialogHeader>
          <DialogTitle data-testid="text-gallery-title">انتخاب تصویر محصول</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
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
          {(selectedImage || customUrl) && (
            <div>
              <Label>پیش‌نمایش:</Label>
              <div className="mt-2 rounded-3xl overflow-hidden border border-border max-w-xs">
                <img
                  src={customUrl || selectedImage}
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
              disabled={!selectedImage && !customUrl}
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