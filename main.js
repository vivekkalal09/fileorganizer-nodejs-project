import fs from "fs/promises";
import fsn from "fs";
import path from "path";

const basepath = "D:\\javascript\\projects\\express-testing"
let files = await fs.readdir(basepath);

for (const item of files) {
    console.log("running for ", item);
    let ext = item.split(".")[item.split(".").length - 1]
    if (ext != "js" && ext != "json" && item.split(".").length > 1) {
        if (fsn.existsSync(path.join(basepath, ext))) {
            fs.rename(path.join(basepath, item), path.join(basepath, ext, item))
            // Move the file to this directory.
        }
        else {
            fs.mkdir(ext);
            fs.rename(path.join(basepath, item), path.join(basepath, ext, item))
        }
    }
}

console.log(path)
