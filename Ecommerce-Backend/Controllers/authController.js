var User = require('../Models/userModel');
var bcrypt = require('bcrypt');
var jwt = require('jsonwebtoken');

var register = async (req, res) => {
    try {
        var { name, email, password, phone, address } = req.body;
        var user = await User.findOne({ Email: email });
        if (user.length > 0) {
            return res.status(200).json({ message: "Already Registered , Login Pleae !" });
        } else {
            var user = new User({
                Name: name,
                Email: email,
                Password: await bcrypt.hash(password, 10),
                Phone: phone,
                Address: address
            })
            await user.save();
            return res.status(200).json({ message: "Registered Successfully !" });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error in Registering your account , Try again Later !" + error });
    }
}

var login = async (req, res) => {
    try {
        var { email, password } = req.body;
        var user = await User.findOne({ Email: email });
        if (!user) {
            return res.status(200).json({ message: "Your Account doesn't exist , Try register your account" });
        } else {
            var hashedPassword = user.Password;
            var isCredentialPass = await bcrypt.compare(password, hashedPassword);
            if (!isCredentialPass) {
                return res.status(200).json({ message: "Invalid Credentials !" });
            } else {
                var token = jwt.sign({ id: user._id, email: user.Email, role: user.Role, name: user.Name }, process.env.SECRET_KEY, { expiresIn: "1h" });
                return res.status(200).json({ message: "Login Success", token: token });
            }
        }
    } catch (error) {
        return res.status(500).json({ message: "Error in Logging in, Try again Later ! " + error });
    }
}

var getProfile = async (req, res) => {
    try {
        var id = req.user.id;
        const user = await User.findById(id);
        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({ message: "Error in getting User Profile " + error });
    }
}

var updateProfile = async (req, res) => {
    try {
        var { userObj, changePassword } = req.body;
        if (changePassword)
            userObj.Password = await bcrypt.hash(userObj.Password, 10);
        await User.findByIdAndUpdate(req.user.id, userObj);
        return res.status(200).json({ message: "User updated successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Error in updating User , Try again Later " + error })
    }
}

module.exports.register = register;
module.exports.login = login;
module.exports.getProfile = getProfile;
module.exports.updateProfile = updateProfile;