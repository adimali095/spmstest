const {db} = require("../config/firebase-client");
const {collection,getDocs,getDoc, doc,query,where, queryEqual, addDoc, setDoc, deleteDoc} = require("firebase/firestore");
const { getPlatformIDFromDB } = require( "./platformModel" );

async function addPlatformProgressToDB(platformProgressData){
    // const platformProgressRef = doc(db, "platformProgress");
    // await setDoc(platformProgressRef, platformProgressData);
    // platformProgressData contains platformid, studentemail, mentoremail, populatedfields of corresponding platform (which was auto generated)

    // platformProgressData["platformid"] = (await getPlatformIDFromDB(platformProgressData.platformname)).platformid;
 
    const platformProgressRef = collection(db, "platformProgress");
    const res = await addDoc(platformProgressRef, platformProgressData);
    return res;
};

async function updatePlatformProgressInDB(platformprogressid, platformProgressData) {
    const platformProgressRef = doc(db, "platformProgress", platformprogressid);
    const res = await setDoc(platformProgressRef, platformProgressData, {merge : true});
    return res;
}

async function deletePlatformProgressFromDB(platformprogressid){
    const platformProgressRef = doc(db,"platformProgress",platformprogressid);
    const res = await deleteDoc(platformProgressRef);
    console.log(res);
    return res;
}

async function getAllPlatformProgressesFromDB(){
    const allPlatformProgressRef = collection(db,"platformProgress");
    const snapshot = await getDocs(allPlatformProgressRef);
    const platformProgresses = [];
    snapshot.forEach(doc => {
        platformProgresses.push(doc.data());
    });
    return platformProgresses;
}

async function getAllPlatformProgressesOfStudentFromDB(studentemail) {
    const platformProgressRef = collection(db, "platformProgress");
    const q = query(platformProgressRef, where("studentemail", "==", studentemail));
    const snapshot = await getDocs(q);
    const platformProgresses = [];
    snapshot.forEach(doc => {
        platformProgresses.push(doc.data());
    });

    //console.log("Platform progress array: ", platformProgresses);
    return platformProgresses;
}

async function getPlatformProgressFromDB(platformprogressid) {
    const PlatformProgressRef = doc(db, "platformProgress", String(platformprogressid));
    const docc = await getDoc(PlatformProgressRef);
    if(!docc.exists){
        return null;
    }
    console.log(docc.data());
    return docc.data();    
}

/*async function getPlatformProgressFromDB(platformid, studentemail){
    //const platformid = await getPlatformIDFromDB(platformname);
    const platformProgressRef = collection(db, "platformProgress");
    const q = query(platformProgressRef, where("studentemail", "==", studentemail), where("platformid", "==" ,platformid));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
        console.log("No matching documents.");
        return false;
    }

    const platformProgresses = [];
    snapshot.forEach(doc => {
        platformProgresses.push(doc.data());
    });
    return platformProgresses;
}*/

async function getPlatformProgressIDFromDB(platformid, studentemail){
    //platformname should be unique
    const PlatformProgressRef = collection(db, "platformProgress");
    //console.log(studentemail);
    //console.log(platformid);
    const q = 
    query(PlatformProgressRef, where("studentemail", "==", studentemail), where("platformid", "==" ,platformid));
    const snapshot = await getDocs(q);
    //console.log(snapshot);
    
    const docs = [];
    snapshot.forEach(doc => docs.push(doc.id));
    console.log(docs);
    if(docs.length !== 0){
        const res = {platformProgressid : docs[0] }
        //console.log(res); 
        return res ;
    }
    return undefined;
}

module.exports =
{ getPlatformProgressIDFromDB, addPlatformProgressToDB, updatePlatformProgressInDB, deletePlatformProgressFromDB, getAllPlatformProgressesFromDB, getPlatformProgressFromDB, getAllPlatformProgressesOfStudentFromDB};