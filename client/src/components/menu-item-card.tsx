import type { MenuItem } from "@shared/schema";

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  return (
    <div className="menu-card bg-card rounded-3xl overflow-hidden shadow-lg border border-border" data-testid={`card-menu-item-${item.id}`}>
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
          <div className="price-tag text-primary-foreground px-4 py-2 rounded-full text-base font-bold mx-auto inline-block" data-testid={`text-item-price-${item.id}`}>
            {formatPrice(item.price)}
          </div>
        </div>
      </div>
    </div>
  );
}
