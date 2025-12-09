const fs = require("fs");

(async()=>{
//   const readStrem = await    fs.createReadStream("first.txt")
//   const writeStrem = await fs.createWriteStream("second.txt");

    const filestats= await    fs.promises.stat("first.txt");
    console.log(filestats)

// readStrem.on("data",(chunk)=>{
//     if(!writeStrem.write(chunk.toString("utf-8"))){
//         readStrem.pause()
//     }
// })

// writeStrem.on("drain",()=>{
//     readStrem.resume()
// })
// readStrem.on("end",()=>{
//     console.log("done task")
//     writeStrem.end("Done writing!");
// })

})()
