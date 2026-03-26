import {ProductFunctionRepository, ProductI} from "../interfaces/Product.interface"

const ProductList : ProductI[] = [
    {
        id: "wefkwefwmelfwlefwe",
        name: "Manzana",
        price: 2,
        stock: 10,
        image: "https.//image.com",
        descripcion: ""
    }
]


class ProductService implements ProductFunctionRepository {
    async getAll(): Promise<ProductI[]> {
        try {

            const data = ProductList as ProductI[]
            return await data

        }catch (error){
            throw new Error((error as Error).message)
        }
    }
    create(data: Partial<ProductI>): ProductI {
        try {
            return {
        id: "wefkwefwmelfwlefwe",
        name: "Manzana",
        price: 2,
        stock: 10,
        image: "https.//image.com",
        descripcion: ""
                
            

            }

        }catch (error){
            throw new Error("Method not implemented.")
        }
    }
    update(id: string, data: Partial<ProductI>): ProductI {
        try {

                return {
        id: "wefkwefwmelfwlefwe",
        name: "Manzana",
        price: 2,
        stock: 10,
        image: "https.//image.com",
        descripcion: ""
                
            

            }

        }catch (error){
            throw new Error("Method not implemented.")
        }
    }
    delete(id: string): ProductI {
        try {

            return {
        id: "wefkwefwmelfwlefwe",
        name: "Manzana",
        price: 2,
        stock: 10,
        image: "https.//image.com",
        descripcion: ""
                
            

            }


        }catch (error){
            throw new Error("Method not implemented.")
        }
    }

}

export const productService = new ProductService()

export default ProductService 
