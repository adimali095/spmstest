const {admin} = require("./firebase");
async function decodeToken(idToken){
    try{
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        console.log('Decoded Token:', decodedToken);
        return decodedToken;
    } 
    catch (error){
        console.error('Error decoding token:', error);
        throw error;
    }
}
async function logCustomClaims(user){
    try{
        const userRecord = await admin.auth().getUser(user.uid);
        const customClaims = userRecord.customClaims;
        console.log(`Custom claims for used ${user.uid} : `, customClaims);
    }
    catch(error){
      console.error(`Error retrieving custom claims for user ${user.uid} : `, error);
    }
};
async function setUserRole(uid, role){
    try{
        await admin.auth().setCustomUserClaims(uid, { role: role });
        console.log(`Successfully set custom claim role to ${role} for user ${uid}`);
    } 
    catch (error){
        console.error('Error setting custom claims:', error);
    }
}

async function setUserCustomClaims(uid, customClaimsObject) {
    try {
        await admin.auth().setCustomUserClaims(uid, customClaimsObject);
        console.log(`Successfully set custom claims ${customClaimsObject}for user ${uid}`);
    } 
    catch (error) {
        console.error('Error setting custom claims:', error);
    }
}

async function getUserFromUID( UIDString ) {
    const user = await admin.auth().getUser(UIDString);
    return user;
}


  module.exports = {decodeToken,setUserRole,logCustomClaims,setUserCustomClaims,getUserFromUID};