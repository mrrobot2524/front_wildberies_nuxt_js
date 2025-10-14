import {Product} from '../../app/models/products.model'

const getNewProducts = (products: Product[]): Product[] => {
  return products
    .filter(p => p.label?.toUpperCase() === 'NEW') // только с меткой NEW
    .reverse() // переворачиваем порядок списка
    .slice(0, 4) // берём первые 4 после переворота
}

export default defineEventHandler(async (): Promise<Product[]> => {
  const products: Product[] = await $fetch('http://127.0.0.1:8000/api/products/')
  const result = getNewProducts(products)
  return result
})