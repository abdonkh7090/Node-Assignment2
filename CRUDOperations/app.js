const http = require("http");
const fs = require("fs");
const path= require("node:path");

function readUsers() {
  const data = fs.readFileSync(path.resolve("CRUDOperations","users.json"), "utf-8");
  return JSON.parse(data);
}

function saveUsers(users) {
  fs.writeFileSync(path.resolve("CRUDOperations","users.json"), JSON.stringify(users, null, 2));
}

const server = http.createServer((req, res) => {

    const method = req.method;
    const url = req.url;

    res.setHeader("Content-Type", "application/json");



  // 1) POST /user  -> إضافة يوزر
    if (url === "/user" && method === "POST") {
        let body = "";

        req.on("data", (chunk) => {
        body += chunk;
        });

        req.on("end", () => {
        const { name, age, email } = JSON.parse(body);
        const users = readUsers();

        const exists = users.find((u) => u.email === email);
        if (exists) {
            return res.end(JSON.stringify({ message: "Email already exists." }));
        }

        const newUser = {
            id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
            name,
            age,
            email,
        };

        users.push(newUser);
        saveUsers(users);
        res.end(JSON.stringify({ message: "User added successfully." }));
        });
    }

  // 2) PATCH /user/id  
    else if (url.startsWith("/user/") && method === "PATCH") {

        const id = Number(url.split("/")[2]);
        let body = "";

        req.on("data", (chunk) => {
        body += chunk;
        });

        req.on("end", () => {
        const data = JSON.parse(body);
        const users = readUsers();

        const user = users.find((u) => u.id === id);
        if (!user) {
            return res.end(JSON.stringify({ message: "User ID not found." }));
        }

        if (data.name){
            user.name = data.name;
        } 
        if (data.age){
            user.age = data.age;
        } 
        if (data.email) {
            user.email = data.email;
        }

        saveUsers(users);
        res.end(JSON.stringify({ message: "User updated successfully." }));
        });
    }

    // 3) DELETE /user/id  
    else if (url.split("/")[1] === "user" && url.split("/")[2] && method === "DELETE") {
        const id = Number(url.split("/")[2]);
        const users = readUsers();

        const index = users.findIndex((u) => u.id === id);
        if (index === -1) {
            return res.end(JSON.stringify({ message: "User ID not found." }));
        }

        users.splice(index, 1);
        saveUsers(users);
        res.end(JSON.stringify({ message: "User deleted successfully." }));
    }

    // 4) GET /user  
    else if (url === "/user" && method === "GET") {
        const users = readUsers();
        res.end(JSON.stringify(users));
    }

    // 5) GET /user/id  
    else if (url.split("/")[1] === "user" && url.split("/")[2] && method === "GET") {
        const id = Number(url.split("/")[2]);
        const users = readUsers();

        const user = users.find((u) => u.id === id);

        if (!user) {
            return res.end(JSON.stringify({ message: "User not found." }));
        }

        res.end(JSON.stringify(user));
    }

    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ message: "Route not found." }));
    }
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});

// link Postman :
// https://abdualrhmannkh147-3771964.postman.co/workspace/Abdualrhman-Nasef-Khalil's-Work~7041643e-a2a0-48f3-8a95-75e591dac939/collection/56166216-fcfbb8aa-ec4e-4307-ac5b-a709c5a9a4a2?action=share&source=copy-link&creator=56166216