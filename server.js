const http = require('http')
const fs = require('fs')

const PORT = 8000

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html')

    let path = './views/'

    switch(req.url){
        case '/':
            path += 'index.html'
            res.statusCode = 202
            break
        case '/about':
            path += 'about.html'
            res.statusCode = 202
            break
        case '/about-me':
            res.statusCode = 301
            res.setHeader('Location', '/about')
            res.end()
            break
        default:
            path += '404.html'
            res.statusCode = 404
            break
    }
    
    fs.readFile(path, (err, data) => {
        if(err){
            console.log(err)
            res.end()
            // res.end(data)
        }else{
            res.write(data)
            res.end()
        }
    })
})

server.listen(PORT, () => {
    console.log(`listening for requests on port ${PORT}`)
})