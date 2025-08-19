const http = require('http');

const port = 8000;

const server = http.createServer((req,res)=>{
    res.write('Hello World')
    res.end()
})

server.listen(port,(err)=>{
    if(err){
        console.error('Error starting server :',err)
        return false
    }

    console.log(`Server is running on http://localhost:${port}`);

})