import { createServer, IncomingMessage, Server, ServerResponse } from "http"
import { productRoute } from "./routes/product.routes";

const server:Server=createServer((req:IncomingMessage,res:ServerResponse)=>{
    productRoute(req,res)
})

server.listen(5000,()=>{
    console.log("server is running");
})