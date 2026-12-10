import http from 'http';
import fs from 'fs';
import { WebSocketServer } from 'ws';
import { text } from 'stream/consumers';

const PORT = 3001;
const server = http.createServer((req, res) => {
    fs.readFile("./public/index.html", (err, data) => {
        if (err) {
            res.writeHead(500);
            res.end("Error loading page");
            return;
        }

        res.writeHead(200, {
            "Content-Type": "text/html"
        });
        res.end(data);
    });
});

const wss = new WebSocketServer({server});


wss.on("connection", (socket, req) => {
    const username = new URL(req.url, "http://localhost").searchParams.get(
        "username",
    );

    //join 
    const joinMessage = {
        type: "system",
        text: `${username} joined`
    };

    wss.clients.forEach((client) => {
        if (client.readyState === 1) {
            client.send(JSON.stringify(joinMessage))
        }
    })

    //incoming
    socket.on("message", (data) => {
        const { username, text } = JSON.parse(data.toString());

        const chatMessage = {
            type: "chat",
            username,
            text
        }

        wss.clients.forEach((client) => {
            if (client.readyState === 1) {
                client.send(JSON.stringify(chatMessage));
            }
        });
    });

    //disconnect
    socket.on("close", () => {
        const leaveMessage = {
            type: "system",
            text: `${username} left`
        }

        wss.clients.forEach((client) => {
            if (client.readyState === 1) {
                client.send(JSON.stringify(leaveMessage));
            }
        });
    })
})

server.listen(PORT, () => {
    console.log(`Chat server running at http://localhost:${PORT}`)
});