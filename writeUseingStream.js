const fs = require("fs/promises");
// 13.135s
// (async()=>{
//    console.time("time") 
//     const filehandel= await fs.open("first.txt","w");
//     for (let index = 0; index < 1000000; index++) {
//        filehandel.write(`${index}`)
        
//     }
//  console.timeEnd("time")
// })()
 

 

// 350.861ms but take memeot 380mb
// (async()=>{
//    console.time("time") 
//     const filehandel= await fs.open("first.txt","w");
//     const stremm= await filehandel.createWriteStream()
//     for (let index = 0; index < 1000000; index++) {
//       stremm.write(`${index}`)
        
//     }
//  console.timeEnd("time")
// })()


(async()=>{
   console.time("time") 
    const filehandel= await fs.open("first.txt","w");
    const stremm= await filehandel.createWriteStream()
    const numm=100000000

    let i= 0;
    let timecount= 0
   const runfin=async() =>{
    
     while(i <numm ){
         const buff =  Buffer.from(`${i} `,"utf-8");
         if(i==numm-1){
         return stremm.end(buff)
            
         }
                 if(!stremm.write(buff)){

                      break 

}
  i++
        }
   }
   runfin()
   stremm.on("drain",()=>{
      ++timecount
runfin()
   }) 

     stremm.on("finish",()=>{
      
 console.timeEnd("time")
               console.log(i,timecount),
               filehandel.close()
            })


})()