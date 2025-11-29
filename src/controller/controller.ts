import { IncomingMessage, ServerResponse } from "http";
import { parsebody } from "../services/parseBody";
import { readfile, writeFile } from "../services/filePath";
import { IProduct } from "../types/IProduct";

export async function productController(req:IncomingMessage,res:ServerResponse){
    const url = req.url
    const method = req.method

    const urlPart = url?.split("/")
    const id=urlPart && urlPart[1]=="product"?Number(urlPart[2]):null

    if(method==="POST" && url==="/product"){
        const body=await parsebody(req);
        const users = readfile()
        const newBlog={
            id:Date.now(),
            ...body
        }
        users?.push(newBlog)
        writeFile(users)
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "sucessfully added",data:body }));
    }else if(method==="GET" && id!==null){
        const product = readfile()
        const item = product.find((p:IProduct)=>p.id===id)
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "sucessfull get data",data:item}));

    }else if(method==="PUT" && id!==null){
        const body =await parsebody(req);
        const products = readfile()
        const index = products.findIndex((p: IProduct) => p.id === id);
        if(index<0){
          res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "product not found"}));   
        }
        products[index] = {id:products[index].id,...body}
        writeFile(products)

        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "product sucessfully update",data:body }));

    }else if(method==="DELETE" && id!==null){
        const product = readfile()
        const index = product.findIndex((p: IProduct) => p.id === id);
        if(index<0){
          res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "product not found"}));   
        }

        product.splice(index,1)
        writeFile(product)
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "product delete sucessfully "}));



    }else{
          res.writeHead(404, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "product not found"}));   
    }
}