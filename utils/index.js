const fs = require('fs');
const requestHandler = (req, res)=>{
    console.log('İstek Endpoint:', req.url)

    if(req.url == "/health"){
    res.statusCode = 200;
    res.end('Sunucu sağlıklı')
    return;
} 
    if(req.url == "/users"){
        const users = fs.readFileSync('./data/users.json', 'utf-8')
    // Cevabı düz JS olarak göndermek mümkün değil. JSON formatına çevirmek gerekir(JSON.stringify)
    // *Altın Kural: En dış cevap nesnesi JSON formatında olmalı, içerikler JSON formatında olmammalı
    // * JSON formatta gönderilir çünkü tüm diller JSON formatı okuyabilir
        res.statusCode = 200;
        res.end(JSON.stringify({
           succes: true,
           message: "Kullanıcılar başarıyla getirildi",
           data:JSON.parse(users) 
           //Users zaten json formatında tutulduğu için iki kere json yapmamak için usersı parse ile deşifre ederiz
    }))
    return;
}
   if(req.url == "/posts"){
    const posts = JSON.parse(fs.readFileSync('./data/posts.json','utf-8' ))
    //Dışardan jsona dönüştüreceğimiz ve içine yazacağımız bu format json olduğu için çözümleme yaptık ve Json.parse ile yazdık
    res.statusCode = 200;
    res.end(JSON.stringify({
         succes: true,
           message: "Gönderiler başarıyla getirildi",
           count: posts.length,
           data: posts
    }))
    return;
}

   res.statusCode = 404;
    res.end ('Bu endpoint sunucuda tanımlı değil(404)')
}

module.exports = requestHandler