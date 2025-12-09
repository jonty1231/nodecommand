const fs = require("fs/promises");


const createCommand = "touch:"
const deleteCommand = "rm:";
const renameCommand= "mv:";
const addContentCommand = "nano:";
const appendCommand="append:"

let creatPath;

const createFile=async(path)=>{
    if( creatPath == path) return
     creatPath=path;
    try {
       
      const file =  await fs.open(path,"r");
        console.log(`${path} is allready exist`)
       await file.close()
    } catch (error) {
   const file =   await fs.open(path,"w")
         console.log(`${path} created successfuly`)
           await file.close()
    }
}

let deletPath;

const deleteFlie= async(path)=>{
    if(deletPath == path) return;
     deletPath = path
    try {
       
        const file= await fs.unlink(path)
       console.log(`${path} remove successfuly`)
       await file.close()

    } catch (error) {
        console.log(`${path} dosn't exit`)
    }
}

let renamepath;
const renameFile= async (oldpath,newpath)=>{
    if(renamepath==`${oldpath}-${newpath}`) return;
     renamepath= `${oldpath}-${newpath}`
try {
   
 const file = await fs.rename(oldpath,newpath)
 console.log(`${oldpath} chnage to this ${newpath}`)
 await file.close()

} catch (error) {
    
}
}
let oldcontent;
const writFile= async(path,content)=>{
    try {
        if (oldcontent == content) return;
           oldcontent = content;
           const filename = await fs.writeFile(path, content);
           console.log('content create successfuly')
           await filename.close();
    } catch (error) {
        
    }
}
let appendPath;
const appendFun= async(path,content)=>{
    try {
        if (appendPath == content) return;
           appendPath = content;
           const filename = await fs.appendFile(path, content);
           console.log('content add successfuly')
           await filename.close();
    } catch (error) {
        
    }
}


( async () => {

const CommandHandeler = await fs.open("./command.txt","r")

CommandHandeler.on("handelevent",async()=>{

    const stats = (await CommandHandeler.stat()).size

    const buffer= Buffer.alloc(stats)
     const offset = 0;
    const length = stats
    const position = 0;
    await CommandHandeler.read(buffer,offset,length,position)
     const data = buffer.toString("utf-8")

     if(data.startsWith(createCommand)){

  await  createFile(data.substring(createCommand.length+1))
     }
     else if (data.startsWith(deleteCommand)){
await deleteFlie(data.substring(deleteCommand.length +1))
     }
     else if (data.startsWith(renameCommand)){
        const sign= " :=> "
  const otherlength = data.indexOf(sign)
       await renameFile(data.substring(renameCommand.length+1,otherlength),data.substring(otherlength+5) )
     }
     else if (data.startsWith(addContentCommand)){
        const sign = " :=> ";
        const otherlength = data.indexOf(sign)
        await writFile(data.substring(addContentCommand.length+1,otherlength),data.substring(otherlength+5))
     }
      else if (data.startsWith(appendCommand)){
        const sign = " :=> ";
        const otherlength = data.indexOf(sign)
        await appendFun(data.substring(appendCommand.length+1,otherlength),data.substring(otherlength+5))
     }
 
})


const commmandFile=  fs.watch("command.txt");

  for await (const comd of commmandFile) {
    // if (comd.eventType == "change") {
    //   CommandHandeler.emit("create");
    // }

    
    if(comd.eventType == "change"){
    CommandHandeler.emit("handelevent")
    }
  }


})();