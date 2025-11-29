const http = require('http');
const fs = require('fs');
const requestHandler = require('./utils/index')
const { count } = require('console');

//Bu da her istek atıldığında çalısır
const server = http.createServer(requestHandler)

//Bu sunucuyu ayağa kaldırır bir kez çalısır
const PORT = 3000
server.listen(PORT, ()=> {
    console.log(`Sunucu ${PORT} adresinden atılan istekleri dinlemeye başladı.`)
    })