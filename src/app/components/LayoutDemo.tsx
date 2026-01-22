import { Card } from "@/app/components/ui/card";
import { ArrowRight, Star, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";

interface LayoutDemoProps {
  isRTL: boolean;
}

export function LayoutDemo({ isRTL }: LayoutDemoProps) {
  const products = [
    {
      id: 1,
      name: isRTL ? "منتج مميز" : "Premium Product",
      price: isRTL ? "٢٩٩ ريال" : "$299",
      rating: 4.5,
    },
    {
      id: 2,
      name: isRTL ? "منتج عادي" : "Standard Product",
      price: isRTL ? "١٤٩ ريال" : "$149",
      rating: 4.0,
    },
  ];

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">
          {isRTL ? "المنتجات المميزة" : "Featured Products"}
        </h2>
        <Button variant="ghost" size="sm">
          {isRTL ? "عرض الكل" : "View All"}
          <ArrowRight className="size-4 ms-2" />
        </Button>
      </div>

      <div className="grid gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex gap-4 p-4 rounded-lg border hover:border-primary transition-colors"
          >
            <div className="size-24 rounded-lg bg-muted flex items-center justify-center">
              <ShoppingCart className="size-8 text-muted-foreground" />
            </div>
            
            <div className="flex-1 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold">{product.name}</h3>
                <Badge variant="secondary">{isRTL ? "جديد" : "New"}</Badge>
              </div>
              
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`size-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="text-sm text-muted-foreground ms-2">
                  ({product.rating})
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">{product.price}</span>
                <div className="flex gap-2">
                  <Button size="icon" variant="outline">
                    <Heart className="size-4" />
                  </Button>
                  <Button size="sm">
                    {isRTL ? "أضف للسلة" : "Add to Cart"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
