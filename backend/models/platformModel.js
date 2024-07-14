const {db} = require("../config/firebase-client");
const {collection,getDocs,getDoc, updateDoc, deleteField, arrayRemove, doc,query,where, queryEqual, addDoc, setDoc, deleteDoc} = require("firebase/firestore")

async function checkIfPlatformExists(platformname){
    const platformid = await getPlatformIDFromDB(platformname);
    const docRef = doc(db, "platforms", platformid.platformid);
    const docSnap = await getDoc(docRef);
    //console.log(docSnap.exists());
    return docSnap.exists();
}

async function getPlatformIDFromDB(platformname){
    //platformname should be unique
    const allcertificateRef = collection(db, "platforms");
    const q = query(
        allcertificateRef, 
        where("platformname","==",platformname));
    const snapshot = await getDocs(q);
    //console.log(snapshot);
    
    const docs = [];
    snapshot.forEach(doc => docs.push(doc.id));
   // console.log(docs);
    if(docs.length !== 0){
        const res = {platformid : docs[0] }
        //console.log(res); 
        return res ;
    }
    return undefined;
}

async function getAllPlatformsFromDB(){
    const allPlatformRef = collection(db,"platforms");
    const snapshot = await getDocs(allPlatformRef);
    const platforms = [];
    snapshot.forEach(doc => {
        platforms.push(doc.data());
    });
    return platforms;
}

async function getSpecificPlatformFromDB(platformid) {
    const PlatformRef = doc(db, "platforms", String(platformid));
    const docc = await getDoc(PlatformRef);
    if(!docc.exists){
        return null;
    }
    return docc.data();    
}

//platformname - no platforms will have same name
async function addPlatformToDB(platformData) {
    const platformRef = collection(db, "platforms");
    const res = await addDoc(platformRef, platformData);
    return res;
}

async function updatePlatformInDB(platformid,updateData){
    const platformRef = doc(db,"platforms",platformid);
    const res = await setDoc(platformRef,updateData,{merge : true});
    return res;
}

async function deletePlatformFromDB(platformid){
    const platformRef = doc(db,"platforms",platformid);
    const res = await deleteDoc(platformRef);
    return res;
}

const deletePlatformFieldFromArrayInDB = async (platformid,fieldname)=>{
    const platformRef = doc(db,"platforms",platformid);
   // console.log(platformRef);
    const docSnap = await getDoc(platformRef);

    if (docSnap.exists()) {
        // Access the 'platformfields' field
        const platformFields = docSnap.data().platformfields;
        console.log('Platform Fields:', platformFields);
        if (platformFields && platformFields.includes(fieldname)) {
            // Remove the specified field from the array
            await updateDoc(platformRef, {
                platformfields: arrayRemove(fieldname)
            });
            console.log(`Field '${fieldname}' removed from platformfields array.`);
            return true;
        } else {
            console.log(`Field '${fieldname}' not found in platformfields array.`);
            return false;
        }
    } else {
        console.log('No such document!');
        return false;
    }

    //await updateDoc(platformRef, { [fieldname ]: deleteField() });
}

const deletePlatformFielFromDB = async (platformid,fieldname)=>{
    const platformRef = doc(db,"platforms",platformid);
    await updateDoc(platformRef, { [fieldname]: deleteField() });
}

module.exports =
{checkIfPlatformExists, addPlatformToDB, updatePlatformInDB, deletePlatformFromDB, getAllPlatformsFromDB, deletePlatformFieldFromArrayInDB, deletePlatformFielFromDB, getPlatformIDFromDB, getSpecificPlatformFromDB };