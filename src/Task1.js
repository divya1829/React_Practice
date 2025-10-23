const http=require("http")
const PORT=5500
const myServer=http.createServer((req,res)=>{
    res.write("It's My Server")
    res.end()
})
myServer.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}/`)
})
