const {db} = require("../config/firebase-client");
const {collection,getDocs,getDoc, doc,query,where, queryEqual, addDoc, setDoc, deleteDoc} = require("firebase/firestore")

async function getAllProjectsFromDB(){
    const allProjectRef = collection(db,"projects");
    const snapshot = await getDocs(allProjectRef);
    const projects = [];
    snapshot.forEach(doc => {
        projects.push(doc.data());
    });
    return projects;
}

async function getProjectsOfStudentFromDB(studentemail) {
    const allProjectRef = collection(db, "projects");
    const q = query(allProjectRef, where("studentemail", "==", studentemail));
    const snapshot = await getDocs(q);
    const docs = [];
    snapshot.forEach(doc => docs.push(doc.data()));
    return docs;
    
}

async function getSpecificProjectFromDB(projectid) {
    const ProjectRef = doc(db, "projects", String(projectid));
    const docc = await getDoc(ProjectRef);
    if(!docc.exists){
        return null;
    }
    return docc.data();    
}

async function getProjectIDFromDB(studentemail,projectname){
    //console.log(studentemail);
    //console.log(projectname);
    const ProjectRef = collection(db, "projects");
    const q = query(ProjectRef, where("studentemail", "==", studentemail) , where("projectname","==",projectname));
    const snapshot = await getDocs(q);
    //console.log(snapshot);
    
    const docs = [];
    snapshot.forEach(doc => docs.push(doc.id));
    console.log(docs);
    if(docs.length !== 0){
        const res = {projectid : docs[0] }
        console.log(res); 
        return res ;
    }
    return undefined;
}

async function addProjectToDB(projectData) {
    const projectRef = collection(db, "projects");
    const res = await addDoc(projectRef, projectData);
    return true;
}

async function updateProjectInDB(projectid,updateData){
    const projectRef = doc(db,"projects",projectid);
    const res = await setDoc(projectRef,updateData,{merge : true});
    return res;
}

async function deleteProjectFromDB(projectid){
    const projectRef = doc(db,"projects",projectid);
    const res = await deleteDoc(projectRef);
    return res;
}

module.exports ={addProjectToDB, updateProjectInDB, deleteProjectFromDB, getAllProjectsFromDB, getProjectsOfStudentFromDB, getProjectIDFromDB, getSpecificProjectFromDB};