import { productService } from "./functions/Product.service";

let product =  {
        id: "wefkwefwmelfwlefwe",
        name: "Manzana",
        price: 2,
        stock: 10,
        image: "https.//image.com",
        descripcion: ""
    }
let showProduct = await productService.getAll()
let makeProduct = productService.create(product)
let updateProduct = productService.update("fffrrrr",product)
let deleteProduct = productService.delete("ffefsdfsfsfsf")

console.log("get all products", showProduct)
console.log("make one product ", makeProduct);
console.log("update product by id", updateProduct);
console.log("delete product by id", deleteProduct)