import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart } from "lucide-react"

export default function ProductCard({ product }) {
  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
          <img
            src={`/abstract-geometric-shapes.png?height=200&width=200&query=${encodeURIComponent(product.name)}`}
            alt={product.name}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
        <CardTitle className="text-lg font-semibold text-buzz-black">{product.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-gray-600 text-sm mb-3">{product.description}</p>
        <ul className="space-y-1">
          {product.features.map((feature, index) => (
            <li key={index} className="text-sm text-gray-700 flex items-start">
              <span className="text-buzz-gold mr-2">•</span>
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button className="w-full bg-buzz-gold hover:bg-yellow-600 text-buzz-black font-semibold">
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
