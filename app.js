// const { stdin, stdout } = require('process');
// const readLine = require("readline");  // readline module is used to read the consolel input

// const rl = readLine.createInterface({    // creativeInterface method is used to make the interface iteractive. we pass an argument as object
//     input: stdin,
//     output: stdout
// });

// rl.question("Enter your name :", (name) => {   // two arguments in question method. 1st is used to console a string to get input, and other is an arrouw function, and its parameter we get the input as a variable
//     console.log("name :" + name);
//     rl.close();
// })

// rl.on("close", () => {    // close method is used to exit from the question method
//     console.log("exit...");
//     process.exit(0);
// });



// const fs = require("fs");

// const textFile = fs.readFileSync('./Files/text.txt', 'utf-8');

// console.log("textFile :", textFile);

// const fs = require("fs");

// const textFile = fs.readFileSync('./Files/text.txt', 'utf-8');

// console.log("textFile :", textFile);


//fs-module : writeFileSync();

// const fs = require('fs');
// let content = `writeFileSync output.\n\ncreatedAt: ${new Date()}`
// fs.writeFileSync("./Files/output.txt", content)

// callback function

// const fs = require("fs");
// fs.readFile("./Files/text.txt", "utf-8", (error, data) => {
//     console.log(error || data);
//     fs.writeFileSync("./Files/output.txt", data );
// })

// callback hell

// const fs = require('fs');
// fs.readFile("./Files/text.txt", "utf-8" , (error, data) => {
//     console.log(error);
//     fs.readFile("./Files/text1.txt", "utf-8" , (error1, data1) => {
//         console.log(error1);
//         fs.readFile("./Files/text2.txt", "utf-8", (error2, data2) => {
//             console.log(error2);
//             let content = `content from text.txt: ${data}\ncontent from text1.txt:  ${data1}\ncontent from text2.txt: ${data2}\ncreated at: ${new Date()}`
//             fs.writeFileSync("./Files/output.txt", content)
//         });
//     });
// });


// const http = require('http')
// const fs = require('fs')

// const server = http.createServer((request, response) => {
//     console.log( "request received")
//     const htmlFile = fs.readFileSync('./structure/home.html', 'utf-8')
//     response.end(htmlFile)
// })

// server.listen(4000, () => {
//     console.log("server is running at http://localhost:4000")
// })



//url

// const http = require('http')
// const fs = require('fs')

// const server = http.createServer((request, response) => {
//     console.log( "request received")
//     const htmlFile = fs.readFileSync('./structure/home.html', 'utf-8')
//     const aboutHtmlFile = fs.readFileSync('./structure/about.html', 'utf-8')

//     if(request.url === "/"){
//         response.end(htmlFile)
//     }else if (request.url === '/about'){
//         response.end(aboutHtmlFile)
//     }else{
//         response.end("404 page not found")
//     }
    
// })

// server.listen(4000, () => {
//     console.log("server is running at http://localhost:4000")
// })



// const http = require('http')
// const fs = require('fs')

// const server = http.createServer((request, response) => {
//     console.log('request received')
//     const htmlFile = fs.readFileSync('./structure/home.html', 'utf-8')
//     const aboutHtmlFile = fs.readFileSync('./structure/about.html', 'utf-8')

//     if(request.url === "/"){
//         response.end(htmlFile)
//     }else if (request.url === '/about'){
//         response.end(aboutHtmlFile)
//     }else(
//         response.end("404 page not found")
//     )
// })

// server.listen(4000, () => {
//     console.log('server is running at http://localhost:4000')
// })


const http = require('http');
const url = require('url')

const server = http.createServer((request, response) => {

    const parsedUrl = url.parse(request.url, true);
    console.log(parsedUrl);
    const pathName = parsedUrl.pathname;
    console.log(pathName);
    const query = parsedUrl.query;
    
    const id = query.id;
    console.log(id);
})

server.listen(4000, () => {
    console.log('server running at http://localhost:4000');
});