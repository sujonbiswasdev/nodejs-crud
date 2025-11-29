import { IncomingMessage } from "http";

export function parsebody(req:IncomingMessage):Promise<any>{
    return new Promise((resolve,rejected)=>{
        let body=""
        req.on("data",(chunk:any)=>{
            body+=chunk
        })
        req.on("end",()=>{
            try {
                resolve(JSON.parse(body))
            } catch (error:any) {
                rejected(error.message)
                
            }
        })
    })
}