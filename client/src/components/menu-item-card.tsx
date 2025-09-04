import type { MenuItem } from "@shared/schema";

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const hasDiscount = item.discountPercent && item.discountPercent > 0;
  const discountedPrice = hasDiscount ? Math.round(item.price * (1 - item.discountPercent / 100)) : item.price;

  return (
    <div className="menu-card bg-card rounded-3xl overflow-hidden shadow-lg border border-border relative" data-testid={`card-menu-item-${item.id}`}>
      {hasDiscount && (
        <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold z-10" data-testid={`badge-discount-${item.id}`}>
          {item.discountPercent}% تخفیف
        </div>
      )}
      
      {item.imageUrl && (
        <img 
          src={item.imageUrl} 
          alt={item.name} 
          className="w-full h-32 object-cover"
          data-testid={`img-item-${item.id}`}
        />
      )}
      
      <div className="p-4">
        <div className="text-center space-y-3">
          <h3 className="text-lg font-semibold text-foreground" data-testid={`text-item-name-${item.id}`}>
            {item.name}
          </h3>
          <div className="flex flex-col items-center gap-1">
            {hasDiscount && (
              <div className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${item.id}`}>
                {formatPrice(item.price)}
              </div>
            )}
            <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-base font-bold mx-auto inline-block" data-testid={`text-item-price-${item.id}`}>
              {formatPrice(discountedPrice)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
