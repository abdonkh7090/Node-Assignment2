const fs = require("node:fs");
const path = require("node:path");

//1   the current file path and directory

function current_fpath_directory() {
    console.log({__dirname,__filename})
}

current_fpath_directory();

//2   function that takes a file path and returns its file name:

function FileName(FilePath) {
    // /user/files/report.pdf

    return path.basename(FilePath);
};


console.log(FileName("/user/files/report.pdf"))


//3  function that builds a path from an object:

function buildsPath(obj) {
    return path.format(obj)
}

console.log(buildsPath({ dir:"/folder", name:"app", ext:".js"}));  // مراجعة 


//4  function that returns the file extension from a given file path

function file_extension(Fpath) {
    return path.extname(Fpath);
}

console.log(file_extension(" /docs/readme.md"))


//5  function that parses a given path and returns its name and ext:

function parses(Fpath) {
    const {name, ext} =  path.parse(Fpath);

    return {name,ext};
}

console.log(parses("/home/app/main.js"));


//6   function that checks whether a given path is absolute:

function CheckAbsolute(path1) {
    return path.isAbsolute(path1);  // boolean 
}

console.log(CheckAbsolute(path.resolve())); // true
console.log(CheckAbsolute("./q1/yoyo.js")); // false


//7   function that joins multiple segments:

function Join2(...segments) {  // rest عشان  ممكن يكون العدد يختلف  
    return path.join(...segments)
}

console.log(Join2("src","components", "App.js"));


//8  function that resolves a relative path to an absolute one:

function resolves(relative_path) {
    return path.resolve(relative_path)
}

console.log(resolves("./index.js"));


//9   function that joins two paths 

///folder1, folder2/file.txt

function JoinPaths(...paths) {
    return path.join(...paths);
}

console.log(JoinPaths("folder1", "folder2/file.txt"));


//10  function that deletes a file asynchronously 


function DeleteFile(file) {
    fs.unlink(path.resolve(file),()=>{
        console.log("The file.txt is deleted.");
    })
}

DeleteFile("./q1/q2/abdo.js"); 


//11
function CreateFolder(pathFolder) {
    try {
        fs.mkdirSync(pathFolder, { recursive: true });
        return "Success";
    } catch (error) {
        return error.message;
    }
}

console.log(CreateFolder(path.resolve("q1", "q2", "q4")));

//12

let {EventEmitter} = require("node:events");

const event = new EventEmitter();

event.on("start",()=>{
    console.log("Welcome event triggered!");
});


event.emit("start");



//13

event.on("login",(userName)=>{
    console.log(`User logged in: ${userName}`);
})


event.emit("login","Abdo")


//14

const notes = fs.readFileSync("./notes.txt","utf-8");

console.log(` the file content => ${notes}`);


//15

fs.writeFile("./async.txt","Async save","utf-8",()=>{
    console.log("Done Write");
})

//16

let checkPath = path.resolve("notes.txt");

if(checkPath){
    console.log(`${checkPath} is exist`);
}else{
    console.log(`${checkPath} is Not exist`);
}

//or 

console.log(fs.existsSync("./notes.txt")); // true

//17

const os = require("os");

function getSystemInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch(),
    };
}


console.log(getSystemInfo());


//18

const readStream = fs.createReadStream(path.resolve("big.txt"),{highWaterMark:4, encoding:"utf-8"});


// readStream.on("data",(chunk)=>{
//     console.log(chunk);
// })





//19
const ReadStream1 = fs.createReadStream(path.resolve("source.txt"),{encoding:"utf-8"});

const WriteStream1 = fs.createWriteStream(path.resolve("dest.txt"));

ReadStream1.on("data",(chunk)=>{
    WriteStream1.write(chunk)
})

ReadStream1.on("end",()=>{
    console.log("File copied using streams");
})

//or

const ReadStream2 = fs.createReadStream(path.resolve("source.txt"),{encoding:"utf-8"});

const WriteStream2 = fs.createWriteStream(path.resolve("dest.txt"));

ReadStream2.pipe(WriteStream2) 


//20
const {createGzip} = require("zlib")

const ReadStream3 = fs.createReadStream(path.resolve("data.txt"),{encoding:"utf-8"});

const WriteStream3 = fs.createWriteStream(path.resolve("data.txt.gz"));


ReadStream3.pipe(createGzip()).pipe(WriteStream3)