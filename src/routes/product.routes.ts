import { IncomingMessage, ServerResponse } from "http";
import { productController } from "../controller/controller";

export const productRoute=(req:IncomingMessage,res:ServerResponse)=>{
    console.log(req.url);

    const url = req.url
    const method = req.method

    if(method==="GET" && url === "/"){
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "Eita root url" }));
    }else if(url?.startsWith("/product")){
        productController(req,res)
    }else{
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "bhai eikhane kono kichu nai" }));
    }
}