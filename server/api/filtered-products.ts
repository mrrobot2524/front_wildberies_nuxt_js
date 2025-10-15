import { Product } from "~/models/products.model";
export interface Query {
    field: keyof Product; 
    name: string | undefined;
}

const getFilteredProducts = (products: Product[], query: Query) => {
    if(query.field && query.name){
        return products.filter(c => c[query.field] === query.name).reverse() ;
    }else{
        return products.reverse();
    }
}

export default defineEventHandler(async (event) => {
    const {field, name}: Query = getQuery(event);
    const products: Product[] = await $fetch('http://127.0.0.1:8000/api/products/');

  return getFilteredProducts(products, {field, name});
})