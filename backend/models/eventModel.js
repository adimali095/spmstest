const {db} = require("../config/firebase-client");
const {collection,getDocs,getDoc, doc,query,where, queryEqual, addDoc, setDoc, deleteDoc} = require("firebase/firestore")

async function getAllEventsFromDB(){
    const allEventRef = collection(db,"events");
    const snapshot = await getDocs(allEventRef);
    const event = [];
    snapshot.forEach(doc => {
        event.push(doc.data());
    });
    return event;
}

async function getEventOfStudentFromDB(studentemail) {
    const allEventRef = collection(db, "events");
    const q = query(allEventRef, where("studentemail", "==", studentemail));
    const snapshot = await getDocs(q);
    //console.log(snapshot);
    
    const docs = [];
    snapshot.forEach(doc => docs.push(doc.data()));
    return docs;
}

async function addEventToDB(eventData) {
    const eventRef = collection(db, "events");
    const res = await addDoc(eventRef, eventData);
    return res;
}

async function updateEventInDB(eventid,eventData){
    const eventRef = doc(db,"events",eventid);
    const res = await setDoc(eventRef,eventData,{merge : true});
    return res;
}

async function deleteEventFromDB(eventid){
    const eventRef = doc(db,"events",eventid);
    const res = await deleteDoc(eventRef);
    return res;
}

async function getEventIDOfStudentFromDB(eventname, studentemail){
    const eventRef = collection(db, "events");
    const q = query(
        eventRef, 
        where("studentemail", "==", studentemail) , 
        where("eventname","==", eventname));
    const snapshot = await getDocs(q);
    //console.log(snapshot);
    
    const docs = [];
    snapshot.forEach(doc => docs.push(doc.id));
    console.log(docs);
    if(docs.length !== 0){
        const res = {eventid : docs[0] }
        console.log(res); 
        return res ;
    }
    return undefined;
}

async function getSpecificEventFromDB(eventid) {
    const EventRef = doc(db, "events", String(eventid));
    const docc = await getDoc(EventRef);
    if(!docc.exists){
        return null;
    }
    return docc.data();    
}

module.exports ={addEventToDB, updateEventInDB, deleteEventFromDB, getAllEventsFromDB, getSpecificEventFromDB, getEventOfStudentFromDB, getEventIDOfStudentFromDB};