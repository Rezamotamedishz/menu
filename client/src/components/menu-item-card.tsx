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
          className="w-full h-48 object-cover"
          data-testid={`img-item-${item.id}`}
        />
      )}
      
      <div className="p-6">
        <div className="text-center space-y-4">
          <h3 className="text-xl font-semibold text-foreground" data-testid={`text-item-name-${item.id}`}>
            {item.name}
          </h3>
          <div className="price-tag text-primary-foreground px-6 py-3 rounded-full text-lg font-bold mx-auto inline-block" data-testid={`text-item-price-${item.id}`}>
            {formatPrice(item.price)}
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="flex text-accent text-sm">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="fas fa-star"></i>
              ))}
            </div>
            <span className="text-xs text-muted-foreground">(عالی)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
