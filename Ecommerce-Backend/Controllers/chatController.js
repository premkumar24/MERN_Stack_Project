var Chat = require('../Models/chatModel');
var User = require('../Models/userModel');

var getChat = async (req, res) => {
    try {

        const adminObj = await User.findOne({"Role":"admin"});
        const { id, role } = req.user;
        var SenderId, RecieverId;
        if (role == 'admin') {
            SenderId = adminObj._id;
            RecieverId = req.params.id
        } else {
            SenderId = id;
            RecieverId = adminObj._id;
        }
        //const { SenderId, RecieverId } = req.params;
        const chat = await Chat.find({
            $or: [{
                SenderId: SenderId,
                RecieverId: RecieverId
            },
            {
                SenderId: RecieverId,
                RecieverId: SenderId
            }]
        }).sort({ TimeStamp: 1 });
        return res.status(200).json({ chat,SenderId,RecieverId });
    }
    catch (error) {
        return res.status(500).json({ message: "Error in getting Chats " + error });
    }
}

var getDistinctChat = async (req, res) => {

    try {
        var adminId = req.user.id;
        const senderIds = await Chat.distinct("SenderId", { RecieverId: adminId });
        const receiverIds = await Chat.distinct("RecieverId", { SenderId: adminId });

        const uniqueUserIds = [...new Set([...senderIds, ...receiverIds])];

        // Populate usernames from the User model
        const users = await User.find({ _id: { $in: uniqueUserIds } }).select("Name");
        return res.status(200).json({ users });
    }
    catch (error) {
        return res.status(200).json({ message: "Error in getting User List " + error });
    }
}

var saveChat = async (chatObj) => {

    return new Promise(async (resolve, reject) => {
        try {
            var chat = new Chat(chatObj);
            await chat.save();
            resolve(chat);
        }
        catch (error) {
            reject(error);
        }
    })

}

var deleteChat = async (req,res) =>{
    try{
        await Chat.deleteMany({});
        return res.status(200).json({message:"Deleted All Users Chat History"});
    }
    catch(error){
        return res.status(500).json({message:"Deleted All Users Chat History"});
    }
}

module.exports.getChat = getChat;
module.exports.saveChat = saveChat;
module.exports.getDistinctChat = getDistinctChat;
module.exports.deleteChat = deleteChat;