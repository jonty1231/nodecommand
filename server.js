 const fs = require("fs");


(async()=>{

    const readStream= await fs.createReadStream("first.txt");
    const writeSteam = await fs.createWriteStream("second.txt")

    readStream.on("data",(chunk)=>{
        if(!writeSteam.write(chunk.toString("utf-8"))){
            readStream.pause()
        }
    })
writeSteam.on("drain",()=>{
  readStream.resume()
})

})()
  