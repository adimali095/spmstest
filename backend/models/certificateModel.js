const {db} = require("../config/firebase-client");
const {collection,getDocs,getDoc, doc,query,where, queryEqual, addDoc, setDoc, deleteDoc} = require("firebase/firestore")

async function getAllCertificatesFromDB(){
    //const allMentorRef = db.collection("mentors");
    const allCertificateRef = collection(db,"certificates");
    //const snapshot = await allMentorRef.get();
    const snapshot = await getDocs(allCertificateRef);
    const certificates = [];
    snapshot.forEach(doc => {
        certificates.push(doc.data());
    })
    return certificates;
    //return data.mentors;
}
async function getCertificatesOfStudentFromDB(studentemail){
    const certificateRef = collection(db,"certificates");
    const q = query(certificateRef,where("studentemail","==",studentemail));
    const snapshot = await getDocs(q);
    console.log(snapshot)
    if(snapshot.empty){
        return null;
    }
    docss = []
    snapshot.forEach(dcc => docss.push(dcc.data()))
    return docss;
}