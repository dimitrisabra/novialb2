export type Product = {
  slug: string
  name: string
  price: string
  regularPrice?: string
  salePrice?: string
  priceRange?: string
  category: "Bags" | "Accessories"
  badge?: "New" | "Hot" | "Sale"
  hasVariants?: boolean
  image: string
  gallery?: string[]
  shortDescription: string
  description: string[]
}

const IMG = "/images/novia"

// All content, names, prices and descriptions are preserved exactly as the
// original store. Only presentation is modernized.
export const products: Product[] = [
  {
    slug: "augue-adipiscing-euismod",
    name: "Augue adipiscing euismod",
    price: "199 $",
    category: "Bags",
    image: `${IMG}/img-5022ac0658.jpg`,
    gallery: [`${IMG}/img-5022ac0658.jpg`, `${IMG}/img-d4a382c8ad.jpg`],
    shortDescription:
      "Scelerisque facilisi rhoncus non faucibus parturient senectus lobortis a ullamcorper vestibulum mi nibh ultricies a parturient gravida a vestibulum leo sem in. Est cum torquent mi in scelerisque leo aptent per at vitae ante eleifend mollis adipiscing.",
    description: [
      "Scelerisque facilisi rhoncus non faucibus parturient senectus lobortis a ullamcorper vestibulum mi nibh ultricies a parturient gravida a vestibulum leo sem in. Est cum torquent mi in scelerisque leo aptent per at vitae ante eleifend mollis adipiscing.",
    ],
  },
  {
    slug: "classic-wooden-chair",
    name: "Classic wooden chair",
    price: "299 $",
    category: "Bags",
    image: `${IMG}/img-fa1b02106e.jpg`,
    gallery: [`${IMG}/img-fa1b02106e.jpg`, `${IMG}/img-048eb545e7.jpg`],
    shortDescription:
      "Scelerisque facilisi rhoncus non faucibus parturient senectus lobortis a ullamcorper vestibulum mi nibh ultricies a parturient gravida a vestibulum leo sem in. Est cum torquent mi in scelerisque leo aptent per at vitae ante eleifend mollis adipiscing.",
    description: [
      "Scelerisque facilisi rhoncus non faucibus parturient senectus lobortis a ullamcorper vestibulum mi nibh ultricies a parturient gravida a vestibulum leo sem in. Est cum torquent mi in scelerisque leo aptent per at vitae ante eleifend mollis adipiscing.",
    ],
  },
  {
    slug: "decoration-wooden-present",
    name: "Decoration wooden present",
    price: "89 $",
    category: "Bags",
    image: `${IMG}/img-c9a410354f.jpg`,
    gallery: [`${IMG}/img-c9a410354f.jpg`, `${IMG}/img-b38c74bddd.jpg`],
    shortDescription:
      "Nam gravida vulputate est venenatis eu at ullamcorper consectetur parturient suspendisse a elit lobortis ut convallis vestibulum vulputate nunc praesent mattis sem faucibus risus sociosqu.Dapibus curae a ac vestibulum a magnis ullamcorper orci a iaculis adipiscing augue a massa a torquent feugiat a. Scelerisque vestibulum.",
    description: [
      "Nam gravida vulputate est venenatis eu at ullamcorper consectetur parturient suspendisse a elit lobortis ut convallis vestibulum vulputate nunc praesent mattis sem faucibus risus sociosqu.Dapibus curae a ac vestibulum a magnis ullamcorper orci a iaculis adipiscing augue a massa a torquent feugiat a. Scelerisque vestibulum.",
    ],
  },
  {
    slug: "eames-lounge-chair",
    name: "Eames lounge chair",
    price: "399 $",
    category: "Bags",
    badge: "New",
    image: `${IMG}/img-d44e01d9e9.jpg`,
    gallery: [`${IMG}/img-d44e01d9e9.jpg`, `${IMG}/img-2c9257444d.jpg`],
    shortDescription:
      "Scelerisque facilisi rhoncus non faucibus parturient senectus lobortis a ullamcorper vestibulum mi nibh ultricies a parturient gravida a vestibulum leo sem in. Est cum torquent mi in scelerisque leo aptent per at vitae ante eleifend mollis adipiscing.",
    description: [
      "CHARLES & RAY EAMES, 1956",
      "Amet nibh vel tristique dui id ridiculus ligula scelerisque faucibus platea a est imperdiet parturient aliquam taciti parturient.",
    ],
  },
  {
    slug: "eames-plastic-side-chair",
    name: "Eames plastic side chair",
    price: "99 $",
    category: "Bags",
    hasVariants: true,
    image: `${IMG}/img-a82cabf516.jpg`,
    gallery: [`${IMG}/img-a82cabf516.jpg`, `${IMG}/img-8fb635d698.jpg`],
    shortDescription:
      "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing est accumsan lorem vestibulum. Aliquet mus a aptent ullam corper metus accumsan. Habitasse a purus nec ipsum a urna ac ullamcorper varius metus blandit posuere.",
    description: [
      "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing est accumsan lorem vestibulum. Aliquet mus a aptent ullam corper metus accumsan. Habitasse a purus nec ipsum a urna ac ullamcorper varius metus blandit posuere.",
    ],
  },
  {
    slug: "henectus-tincidunt",
    name: "Henectus tincidunt",
    price: "429 $",
    category: "Bags",
    image: `${IMG}/img-8f8bc282bc.jpg`,
    shortDescription:
      "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing est accumsan lorem vestibulum. Aliquet mus a aptent ullam corper metus accumsan. Habitasse a purus nec ipsum a urna ac ullamcorper varius metus blandit posuere.",
    description: [
      "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing est accumsan lorem vestibulum. Aliquet mus a aptent ullam corper metus accumsan. Habitasse a purus nec ipsum a urna ac ullamcorper varius metus blandit posuere.",
    ],
  },
  {
    slug: "iphone-dock",
    name: "iPhone dock",
    price: "349 $",
    regularPrice: "399 $",
    salePrice: "349 $",
    category: "Bags",
    badge: "Sale",
    image: `${IMG}/img-65f4bbee51.jpg`,
    gallery: [`${IMG}/img-65f4bbee51.jpg`, `${IMG}/img-2f51e254e6.jpg`],
    shortDescription:
      "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing est accumsan lorem vestibulum.",
    description: [
      "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing est accumsan lorem vestibulum.",
    ],
  },
  {
    slug: "ornare-auctor",
    name: "Ornare auctor",
    price: "429 $",
    category: "Bags",
    hasVariants: true,
    image: `${IMG}/img-947039669f.jpg`,
    gallery: [`${IMG}/img-947039669f.jpg`, `${IMG}/img-8780b14c70.jpg`],
    shortDescription:
      "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing est accumsan lorem vestibulum. Aliquet mus a aptent ullam corper metus accumsan. Habitasse a purus nec ipsum a urna ac ullamcorper varius metus blandit posuere.",
    description: [
      "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing est accumsan lorem vestibulum. Aliquet mus a aptent ullam corper metus accumsan. Habitasse a purus nec ipsum a urna ac ullamcorper varius metus blandit posuere.",
    ],
  },
  {
    slug: "panton-tunior-chair",
    name: "Panton tunior chair",
    price: "199 $",
    category: "Bags",
    hasVariants: true,
    image: `${IMG}/img-b92e719fad.jpg`,
    gallery: [`${IMG}/img-b92e719fad.jpg`, `${IMG}/img-55f7a019c7.jpg`],
    shortDescription:
      "Placerat tempor dolor eu leo ullamcorper et magnis habitant ultrices consectetur arcu nulla mattis fermentum adipiscing a et bibendum sed platea malesuada eget vestibulum.",
    description: [
      "Placerat tempor dolor eu leo ullamcorper et magnis habitant ultrices consectetur arcu nulla mattis fermentum adipiscing a et bibendum sed platea malesuada eget vestibulum.",
    ],
  },
  {
    slug: "smart-watches-wood-edition",
    name: "Smart watches wood edition",
    price: "599 $",
    category: "Bags",
    hasVariants: true,
    image: `${IMG}/img-618bb0a576.jpg`,
    gallery: [`${IMG}/img-618bb0a576.jpg`, `${IMG}/img-c53f6caec9.jpg`],
    shortDescription:
      "Himenaeos parturient nam a justo placerat lorem erat pretium a fusce pharetra pretium enim sagittis ut nunc neque torquent sem a leo.Dictumst himenaeos primis torquent ridiculus porttitor turpis.",
    description: [
      "Himenaeos parturient nam a justo placerat lorem erat pretium a fusce pharetra pretium enim sagittis ut nunc neque torquent sem a leo.Dictumst himenaeos primis torquent ridiculus porttitor turpis.",
    ],
  },
  {
    slug: "wine-bottle-lantern",
    name: "Wine bottle lantern",
    price: "399 $",
    category: "Bags",
    badge: "Hot",
    image: `${IMG}/img-daaa8175bd.jpg`,
    gallery: [`${IMG}/img-daaa8175bd.jpg`, `${IMG}/img-4f1fcc1902.jpg`],
    shortDescription:
      "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing est accumsan lorem vestibulum. Aliquet mus a aptent ullam corper metus accumsan. Habitasse a purus nec ipsum a urna ac ullamcorper varius metus blandit posuere.",
    description: [
      "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing est accumsan lorem vestibulum. Aliquet mus a aptent ullam corper metus accumsan. Habitasse a purus nec ipsum a urna ac ullamcorper varius metus blandit posuere.",
    ],
  },
  {
    slug: "wooden-single-drawer",
    name: "Wooden single drawer",
    price: "89 $ – 299 $",
    priceRange: "89 $ – 299 $",
    category: "Bags",
    hasVariants: true,
    image: `${IMG}/img-c0d1f47640.jpg`,
    gallery: [`${IMG}/img-c0d1f47640.jpg`, `${IMG}/img-d4e5bfac49.jpg`],
    shortDescription:
      "Placerat tempor dolor eu leo ullamcorper et magnis habitant ultrices consectetur arcu nulla mattis fermentum adipiscing a et bibendum sed platea malesuada eget vestibulum tempor dolor eu leo ullamcorper et magnis habitant ultrices consectetur.",
    description: [
      "Placerat tempor dolor eu leo ullamcorper et magnis habitant ultrices consectetur arcu nulla mattis fermentum adipiscing a et bibendum sed platea malesuada eget vestibulum tempor dolor eu leo ullamcorper et magnis habitant ultrices consectetur.",
    ],
  },
]

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  const key = category.toLowerCase()
  return products.filter((p) => p.category.toLowerCase() === key)
}

export function relatedProducts(slug: string, limit = 8): Product[] {
  return products.filter((p) => p.slug !== slug).slice(0, limit)
}

// Numeric value of a price string for cart math (uses the active/sale price).
export function priceValue(price: string): number {
  const first = price.replace(/\./g, "").match(/(\d+)/)
  return first ? Number.parseInt(first[1], 10) : 0
}

export function formatPrice(value: number): string {
  return value >= 1000
    ? `${value.toLocaleString("en-US").replace(/,/g, ".")} $`
    : `${value} $`
}
