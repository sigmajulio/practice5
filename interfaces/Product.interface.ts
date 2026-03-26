export interface ProductI {
    id : string
    name : string,
    price: number
    stock: number
    image : string
    descripcion : string,
}

export interface ProductFunctionRepository {
    getAll (): Promise<ProductI[]>
    create (data : Partial<ProductI>): ProductI
    update (id : string, data : Partial<ProductI>) : ProductI,
    delete (id : string) : ProductI 
}