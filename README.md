>npm i nodemon yazarız terminale
nodemon kütüphanesi Node.js projelerinde dosyalarda yağtığımız her bir değişiklikten sonra sunucuyu tekrar ayağa kaldırma zorunluluğundan kurtarır. Bir dosyayı her kaydettiğimizde kendi kendine sunucuyu tekrar açar
>Örnek Nodejs HTTP Sunucu Olusturma
1-) Nodejs'ten "http" modülü import edilir const http = require('http');
2-) Modülü kullanarak kendiimize bir sunucu kopyası olusturur ve bie değişkende tutarız const server = http.createServer(()=>{console.log('Sunucuya istek atıldı')})
3-) Sunucu kopyasının içindeki callback fonksiyonu (bir istek atıldığında çalısan fonksiyon)sunucumuzun ihtiyaçlarına göre düzenleriz  res.statusCode = 200
    res.end('Sunucuya harika çalısıyor')
4-) Sunucunun ayağa kalkması için .listen içerisinde çalışılacak portu ve ayağa kalktığında çalışacak callback fonksiyonu gireriz
5-) Sunucuyu ayağa kaldırırız. Çalışıp çalışmadığını da Postmanda bir get isteği atıp kontrol ederiz. NPM START

## Impoer-Export
Varsayılan JS'in aksine NODEJS'te ayarlama yapılmadan(default olarak) import ve export anahtar kelimeleri çalışmaz. 
Onun yerine: 
import yerine require
export yerine module.exports 
kullanılır. 
Başka classdan çağırmak istiyorsa module.exports = requestHandler kullanırız ve diğer clasda
const requestHandler = require('./utils/index') diye çağırırız {} parantez ile yazarsak öyle çağırmamız gerekir. Örneğin
module.exports = {requestHandler} 
const {requestHandler }