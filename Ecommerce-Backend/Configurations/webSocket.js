const { Server } = require('socket.io');
const { saveChat } = require('../Controllers/chatController');

const initializeWebSocket = (server) => {
    const users = {};
    const io = new Server(server, {
        cors: {
            origin: ["http://localhost:4200","http://localhost:3000"],
            methods: ["GET", "POST"],
            credentials: true
        }
    })

    io.on('connection', (socket) => {
        console.log("A user Connected " + socket.id);

        socket.on("userConnect",(userId) =>{
            console.log("User "+userId + "is connected in socket "+socket.id);
            users[userId] = socket.id;
        })

        socket.on("sendMessage", (SenderId, RecieverId, Message) => {
            console.log("message " + Message);
            saveChat({ SenderId, RecieverId, Message }).then((chat) => {
                //io.emit("recieveMessage", chat);
                if(users[SenderId])
                io.to(users[SenderId]).emit("recieveMessage", chat);
                if(users[RecieverId])
                io.to(users[RecieverId]).emit("recieveMessage", chat);
            })
        })

        socket.on("sendNotification", (message) => {
            console.log("message " + message);
            io.emit("recieveNotification", message);
        })

        socket.on("disconnect", () => {
            console.log(" user Disconnected " + socket.id);
        })
        
    })

    return io;
}



module.exports = initializeWebSocket;