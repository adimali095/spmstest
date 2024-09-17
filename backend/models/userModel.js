//has NO controllers or routes associated with it
//Is used during authentication procedures 
const {db} = require("../config/firebase-client");
const {collection,getDocs,getDoc, doc,query,where, queryEqual, addDoc, setDoc, deleteDoc} = require("firebase/firestore")

/*
async function addUserToDB(studentprn, studentcreds) {
    const userRef = doc(db, "users", studentprn);
    await setDoc(userRef, studentcreds);
    return true;
}

async function getUserFromDB(studentprn){
    const userRef = doc(db,"users",String(studentprn));
    const userDoc = await getDoc(userRef);
    if(!userDoc.exists){
        return null;
    }
    return userDoc.data();
}

async function deleteUserFromDB(studentprn){
    const userRef = doc(db,"users",studentprn);
    const res = await deleteDoc(userRef);
    return res;
}
*/

async function addUserToDB(userData) {
    const newUserRef = doc(collection(db, "users"));
    await setDoc(newUserRef, userData);
    return newUserRef.id;
}
async function getUserFromDB(field, value) {
    let res;
    if (field === 'prn') {
        res = query(collection(db, "users"), where("prn", "==", value));
    } else if (field === 'mentorid') {
        res = query(collection(db, "users"), where("mentorid", "==", value));
    } else if(field === 'email'){
        res = query(collection(db, "users"), where("email", "==", value));
    }else {
        throw new Error('Unsupported field for querying');
    }

    const querySnapshot = await getDocs(res);

    if (querySnapshot.empty) {
        return null;
    }
    // Assuming only one user is returned
    const userDoc = querySnapshot.docs[0];
    return userDoc.data();
}
async function deleteUserFromDB(field, value) {
    const userData = await getUserFromDB(field, value);
    if (!userData) {
        throw new Error('User not found');
    }
    // Retrieve the document ID based on the field value
    const userDocId = userData.id; // Assuming We have the document ID stored in userData
    const userRef = doc(db, "users", userDocId);
    await deleteDoc(userRef);
    return true;
}
module.exports = {addUserToDB,getUserFromDB,deleteUserFromDB};