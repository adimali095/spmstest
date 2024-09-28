const { app } = require("../config/firebase-client");
const { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } = require("firebase/auth");
const { addStudentToDB } = require("../models/studentModel");
const { addMentorToDB } = require("../models/mentorModel");
const { addParentToDB } = require("../models/parentModel");
const { addUserToDB, getUserFromDB } = require("../models/userModel");
const { setUserRole, decodeToken,setUserCustomClaims,logCustomClaims,getUserFromUID } = require("../config/adminHelpers");

const signupUser = async (req, res) => {
    const { role } = req.body;

    try {
        const auth = getAuth(app);

        if (role === "student") {
            const { email, password, prn } = req.body;

            if (!email || !prn) {
                return res.status(401).json({ error: { code: 401, message: "Required fields not provided!" } });
            }

            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await setUserCustomClaims(user.uid, {role : role , studentprn : prn, userType: role});
           // console.log("SignUp user : ", user);
            
            //Token MUST BE REFRESHED after adding custom claims or else
            //it will result in auth/invalid-user-token error
            const refreshedToken = await user.getIdToken(true);
            
            await updateProfile(user, { role, prn: prn || null });

            const newStudentUser = { email, prn, role };
            await addUserToDB(newStudentUser);
            await addStudentToDB(newStudentUser);

            return res.status(201).json({ success: true, message: "Student profile created!", data: newStudentUser });
        }

        if (role === "mentor") {
            const { email, mentorid, password } = req.body;

            if (!email || !mentorid) {
                return res.status(401).json({ error: { code: 401, message: "Required fields not provided!" } });
            }

            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await setUserCustomClaims(user.uid, {role : role , mentorid : mentorid, userType: "teacher"});

            //Token MUST BE REFRESHED after adding custom claims or else
            //it will result in auth/invalid-user-token error
            const refreshedToken = await user.getIdToken(true);
            
            await updateProfile(user, { role, mentorid: mentorid || null });

            const newMentorUser = { email, mentorid, role };
            await addUserToDB(newMentorUser);
            await addMentorToDB(newMentorUser);

            return res.status(201).json({ success: true, message: "Mentor profile created!", data: newMentorUser });
        }

        if (role === "parent") {
            const { parentphone, password } = req.body;

            if (!parentphone) {
                return res.status(404).json({ error: { code: 401, message: "Please provide required credentials" } });
            }

            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await setUserCustomClaims(user.uid, {role : role , parentphone : parentphone, userType: role});
            
            //Token MUST BE REFRESHED after adding custom claims or else
            //it will result in auth/invalid-user-token error
            const refreshedToken = await user.getIdToken(true);
            

            await updateProfile(user, { role, parentphone: parentphone || null });

            const newParentUser = { email, parentphone, role };
            await addParentToDB(newParentUser);

            return res.status(200).json({ success: true, message: "Parent profile created!", data: newParentUser });
        }
        if (role === "admin") {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(401).json({ error: { code: 401, message: "Required fields not provided!" } });
            }

            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await setUserCustomClaims(user.uid, {role : role});
            
            //Token MUST BE REFRESHED after adding custom claims or else
            //it will result in auth/invalid-user-token error
            const refreshedToken = await user.getIdToken(true);
            
            
            const newAdminUser = { email, role };
            await addUserToDB(newAdminUser);

            return res.status(201).json({ success: true, message: "Student profile created!", data: newAdminUser });
        }
    } catch (error) {
        console.error(error);

        if (error.code === "auth/email-already-in-use") {
            return res.status(401).json({ error: { code: 401, message: "Email already exists!" } });
        }

        return res.status(500).json({ error: { code: 500, message: "Internal server error" } });
    }
};

const loginUser = async (req, res) => {
    let { role, prn, mentorid, email, password,adminCode } = req.body;

    //console.log("\n\nemail : ",email,"\nadminCode : ",adminCode);
    if(!email && adminCode){
        email = adminCode;
    }
    if (!password) {
        return res.status(400).json({ error: "Password field is required!" });
    }

    try {
        let passedEmail = email;

        if (role === "student" && !email && prn) {
            const studentData = await getUserFromDB("prn", prn);
            passedEmail = studentData.email;
        }

        if (role === "mentor" && !email && mentorid) {
            const mentorData = await getUserFromDB("mentorid", mentorid);
            passedEmail = mentorData.email;
        }
        
        const auth = getAuth(app);
        
        //console.log(passedEmail," ",password);
        await auth.signOut();
        //console.log(auth);
        const userCredential = await signInWithEmailAndPassword(auth, passedEmail, password);
        const idToken = await userCredential.user.getIdToken();
        
        await decodeToken(idToken);
        
        return res.status(200).json({ success: true, message: "Login successful", token: idToken });
    } catch (error) {
        if (["auth/user-not-found", "auth/wrong-password", "auth/invalid-credential"].includes(error.code)) {
            return res.status(401).json({ error: { code: 401, message: "Invalid email or password" } });
        }
        if (error.code === "auth/invalid-user-token") {
            return res.status(401).json({ error: { code: 401, message: "Invalid user token" } });
        }
        return res.status(500).json({ error: { code: 500, message: `Internal server error: ${error.message}` } });
    }
};

const logoutUser = async (req, res) => {
    try {
        return res.status(200).json({ success: true, message: "Logout successful. Please clear your session token on the client side." });
    } catch (error) {
        console.error("Logout error:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
};

const refresh = async (req, res) => {
    try{
        const currentToken = req.body.token;
        //console.log("CurrentToken:", currentToken);
        const decodedToken = await decodeToken(currentToken);
        //const user_id = decodedToken.user_id;
        const user_id = decodedToken.uid;
        console.log("UIDString: ", user_id);
        const user = await getUserFromUID(user_id);

        console.log("User: ", user);
        const refreshedToken = await user.getIdToken(true);

        res.status(200).json({
            token: refreshedToken,
            message: "Token refreshed successfully"
        });
    }
    catch(error){
        console.error("Error refreshing token: ", error);
        res.status(500).json({
            message: "Failed to refresh token",
            error: error.message
        });
    }
};

module.exports = { signupUser, loginUser, logoutUser, refresh };