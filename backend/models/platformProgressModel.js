const {db} = require("../config/firebase-client");
const {collection,getDocs,getDoc, doc,query,where, queryEqual, addDoc, setDoc, deleteDoc} = require("firebase/firestore");
const { getPlatformIDFromDB } = require( "./platformModel" );

async function addPlatformProgressToDB(platformProgressData){
    // const platformProgressRef = doc(db, "platformProgress");
    // await setDoc(platformProgressRef, platformProgressData);
    // platformProgressData contains studentemail and platformid (which was auto generated)

    platformProgressData["platformid"] = (await getPlatformIDFromDB(platformProgressData.platformname)).platformid;
 
    const platformProgressRef = collection(db, "platformProgress");
    const res = await addDoc(platformProgressRef, platformProgressData);
    return res;
};

async function updatePlatformProgressInDB(platformProgressData) {
    try {
        const platformProgressRef = collection(db, "platformProgress");
        const platformid = await getPlatformIDFromDB(platformProgressData.platformname); 
       // console.log(platformid);
        const q = query(platformProgressRef, where("studentemail", "==", platformProgressData.studentemail), where("platformid", "==", platformid.platformid));
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            console.log("No matching documents.");
            return false;
        }

       // console.log("\n\n",snapshot);
        snapshot.forEach(async (doc) => {
            const docRef = doc.ref;
            const res = await setDoc(docRef, platformProgressData, {merge :true});
        });

        console.log("Platform progress updated successfully.");
        return true;
    } catch (error) {
        console.error("Error updating platform progress: ", error);
        return false;
    }
}

async function deletePlatformProgressFromDB(platformname, studentemail){
    const platformid = await getPlatformIDFromDB(platformname);
    const platformProgressRef = collection(db, "platformProgress");
    const q = query(platformProgressRef, where("studentemail", "==", studentemail), where("platformid", "==" ,platformid.platformid));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
        console.log("No matching documents.");
        return false;
    }

    snapshot.forEach(async (doc) => {
        const docRef = doc.ref;
        const res = await deleteDoc(docRef);
        return res;
    });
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

async function getPlatformProgressFromDB(platformname, studentemail){
    const platformid = await getPlatformIDFromDB(platformname);
    const platformProgressRef = collection(db, "platformProgress");
    const q = query(platformProgressRef, where("studentemail", "==", studentemail), where("platformid", "==" ,platformid.platformid));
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
}

module.exports =
{ addPlatformProgressToDB, updatePlatformProgressInDB, deletePlatformProgressFromDB, getAllPlatformProgressesFromDB, getPlatformProgressFromDB};