import path from "path";
import fs from 'fs'

const filepath = path.join(process.cwd(),'/src/database/database.json')

export function readfile(){
   const data= fs.readFileSync(filepath,'utf-8')
   return JSON.parse(data)
}
export function writeFile(data:any){
    fs.writeFileSync(filepath,JSON.stringify(data))
}