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
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-foreground" data-testid={`text-item-name-${item.id}`}>
            {item.name}
          </h3>
          <span className="price-tag text-accent-foreground px-3 py-1 rounded-full text-sm font-bold" data-testid={`text-item-price-${item.id}`}>
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`text-item-description-${item.id}`}>
          {item.description}
        </p>
        <div className="flex items-center gap-2 mt-4">
          <div className="flex text-accent text-sm">
            {[...Array(5)].map((_, i) => (
              <i key={i} className="fas fa-star"></i>
            ))}
          </div>
          <span className="text-xs text-muted-foreground">(عالی)</span>
        </div>
      </div>
    </div>
  );
}
