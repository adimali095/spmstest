const {db,storage} = require("../config/firebase-client");
const {collection,getDocs,getDoc, doc,query,where, queryEqual, addDoc,updateDoc,deleteField, setDoc, deleteDoc,FieldValue} = require("firebase/firestore")
const {getStorage,getMetadata,deleteObject,ref,getDownloadURL,uploadBytesResumable,uploadBytes} = require("firebase/storage");

async function checkIfCertificateExists(certficateid){
    const docRef = doc(db, "certificates", certficateid);
    const docSnap = await getDoc(docRef);
    //console.log(docSnap.exists());
    return docSnap.exists();
}
async function getAllCertificatesFromDB(){
    //const allMentorRef = db.collection("mentors");
    const allCertificateRef = collection(db,"certificates");
    //const snapshot = await allMentorRef.get();
    const snapshot = await getDocs(allCertificateRef);
    const certificates = [];
    snapshot.forEach(doc => {
        certificates.push(doc.data());
    });
    return certificates;
    //return data.mentors;
}

async function getCertificatesOfStudentFromDB(studentemail) {

    const allcertificateRef = collection(db, "certificates");
    const q = query(allcertificateRef, where("studentemail", "==", studentemail));
    const snapshot = await getDocs(q);
    //console.log(snapshot);
    
    const docs = [];
    snapshot.forEach(doc => docs.push(doc.data()));
    return docs;
}

async function addCertificateToDB(certificateData) {
    console.log("test");
    const certificateRef = collection(db, "certificates");
    //const res = await setDoc(certificateRef, certificateData);
    const res = await addDoc(certificateRef, certificateData);
    return res;
}
/*
async function addCertificateToDB(certificateid, certificateData) {
    const certificateRef = doc(db, "certificates", certificateid);
    const res = await setDoc(certificateRef, certificateData);
    return res;
}
*/

// VVVIMP used to get certificate ID
//assuming that no two students have same email
//and a single student does not have certificates having same name
async function getCertificateIDofStudentFromDB(studentemail,certficateName){
    const allcertificateRef = collection(db, "certificates");
    const q = query(
        allcertificateRef, 
        where("studentemail", "==", studentemail) , 
        where("certificatename","==",certficateName));
    const snapshot = await getDocs(q);
    //console.log(snapshot);
    
    const docs = [];
    snapshot.forEach(doc => docs.push(doc.id));
    console.log(docs);
    if(docs.length !== 0){
        const res = {certificateid : docs[0] }
        console.log(res); 
        return res ;
    }
    return undefined;
}

async function updateCertificateInDB(certificateid, certificateData) {
    const certificateRef = doc(db, "certificates", certificateid);
    const res = await setDoc(certificateRef, certificateData, {merge : true});
    return res;
}

async function checkIfCertificateExistInStorage(certificateid)
{

    //this has to be done this way as there is no other method available
    //to check if file exists in storage
    try {
        const storageRef = ref(storage, `certificates/${certificateid}`);
        console.log("test\ntest\ntest");
        const url = await getMetadata(storageRef);
        console.log("\n\ntest\ntest\ntest");
        console.log(url);
        if(!url){
            return false;
        }
        return true;
    }
    catch(e){
        console.log("error while getting data from storage file,returning false");
        return false;
    }
}   
async function deleteCertificateFromDBStorage(certificateid)
{
    const storageRef = ref(storage, `certificates/${certificateid}`);
    await deleteObject(storageRef);
}
async function deleteCertificateFromDB(certificateid){
    if( (await checkIfCertificateExistInStorage(certificateid) ))
    {
        await deleteCertificateFromDBStorage(certificateid);
    }
    
    const certificateRef = doc(db,"certificates",certificateid);
    console.log("before deletedoc");
    const res = await deleteDoc(certificateRef);
    console.log("after deletedoc");
    console.log(typeof(certificateid));
    // console.log(certificateRef);
    console.log(res);
    return res;
}
const uploadCertificateFileToStorage = async (certificateId, file,metadata) => {
    const storageRef = ref(storage, `certificates/${certificateId}`);
    const snapshot = await uploadBytes(storageRef, file.buffer,metadata);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
};
const deleteCertificateLinkFieldFromDB = async (certficateid,fieldname)=>{
    const certificateRef = doc(db,"certificates",certficateid);
    await updateDoc(certificateRef, { [fieldname ]: deleteField() });
}

/*async function approveCertificate(certificateid, mentoremail, status) {
    try {
        // Step 1: Fetch the certificate document using the certificateid
        const allcertificateRef = collection(db, "certificates");
        const q = query(allcertificateRef, where("certificateid", "==", certificateid));
        const certificateSnapshot = await getDocs(q);

        if (certificateSnapshot.empty) {
            return {
                success: false,
                message: "No certificate found with the provided ID."
            };
        }

        let certificateDoc;
        certificateSnapshot.forEach(doc => {
            certificateDoc = doc;
        });
        const studentemail = certificateDoc.data().studentemail;

        // Step 2: Fetch the student document using the studentemail
        const studentRef = collection(db, "students");
        const studentQuery = query(studentRef, where("email", "==", studentemail));
        const studentSnapshot = await getDocs(studentQuery);

        if (studentSnapshot.empty) {
            return {
                success: false,
                message: "No student found with the provided email."
            };
        }

        let studentDoc;
        studentSnapshot.forEach(doc => {
            studentDoc = doc;
        });
        const studentMentorEmail = studentDoc.data().mentormail;

        // Step 3: Verify if the mentoremail matches the mentor email in the student document
        if (mentoremail !== studentMentorEmail) {
            return {
                success: false,
                message: "Mentor email does not match the student's mentor email."
            };
        }

        // Step 4: Update the certificate document with the approvestatus
        const certificateRef = doc(db, "certificates", certificateDoc.id);
        await updateDoc(certificateRef, { approvedstatus: status });

        return {
            success: true,
            message: "Certificate approved successfully!"
        };
    } catch (error) {
        console.error("Error approving certificate:", error);
        return {
            success: false,
            message: "Internal Server Error"
        };
    }
}*/

module.exports ={getCertificateIDofStudentFromDB,deleteCertificateLinkFieldFromDB,deleteCertificateFromDBStorage,checkIfCertificateExists,addCertificateToDB, updateCertificateInDB, deleteCertificateFromDB, getAllCertificatesFromDB, getCertificatesOfStudentFromDB,uploadCertificateFileToStorage,checkIfCertificateExistInStorage};

