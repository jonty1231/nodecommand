const fs = require("fs/promises");

const creatFile = async (path) => {
  try {
    const openfs = await fs.open(path, "r");
    openfs.close();
    console.log(`file allready exist ${path}`);
  } catch (error) {
    const newfile = await fs.open(path);
    console.log(`Create file ${path}`);
    newfile.close();
  }
};

const deletingFile = async (path) => {
  try {
    const existFile = await fs.unlink(path);
    console.log(`${path} file delete`);
    existFile.close();
  } catch (error) {
    console.log(`${path} dose't exist`);
  }
};

const renameFile = async (oldpath, newpath) => {
  try {
    const renamstreen = await fs.rename(oldpath, newpath);
    renamstreen.close();
  } catch (error) {
    console.log("");
  }
};

let oldcontent;
const addContent = async (path, content) => {
  try {
    if (oldcontent == content) return;
    oldcontent = content;
    const filename = await fs.appendFile(path, content);
    await filename.close();
  } catch (error) {}
};

(async () => {
  const CommandHandeler = await fs.open("./command.txt", "r");

  const creatCommand = "create file";
  const deleteCommand = "delete file";
  const renameCommand = "rename file";
  const addContentCommand = "add content";

  CommandHandeler.on("create", async () => {
    const stats = (await CommandHandeler.stat()).size;
    const buffer = Buffer.alloc(stats);
    const offset = 0;
    const length = stats;
    const position = 0;

    await CommandHandeler.read(buffer, offset, length, position);
    const data = await buffer.toString("utf-8");
    if (data.includes(creatCommand)) {
      await creatFile(data.substring(creatCommand.length + 1));
    } else if (data.includes(deleteCommand)) {
      await deletingFile(data.substring(deleteCommand.length + 1));
    } else if (data.includes(renameCommand)) {
      const fileindex = data.indexOf(" :-> ");
      const oldpath = data.substring(deleteCommand.length + 1, fileindex);
      await renameFile(oldpath, data.substring(fileindex + 5));
    } else if (data.includes(addContentCommand)) {
      const getcontentIndex = data.indexOf(" :=> ");
      const filepath = data.substring(
        addContentCommand.length + 1,
        getcontentIndex
      );
      await addContent(filepath, data.substring(getcontentIndex + 5));
    }
  });

  const commmandFile = fs.watch("./command.txt");

  for await (const comd of commmandFile) {
    if (comd.eventType == "change") {
      CommandHandeler.emit("create");
    }
  }

  CommandHandeler.close();
  commmandFile.close();
})();
