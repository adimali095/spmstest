//error prone code 
//dont know where error is occuring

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

            //Token MUST BE REFRESHED after adding custom claims or else
            //it will result in auth/invalid-user-token error
            //await setUserCustomClaims(user.uid, {role : role , prn : prn});
            await setUserRoleAndPRNForStudent(user.uid,role,prn);
            //force token to refresh after setting custom claims
            const refreshedToken = await user.getIdToken(true);
            decodeToken(refreshedToken);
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

            //Token MUST BE REFRESHED after adding custom claims or else
            //it will result in auth/invalid-user-token error
            //await setUserCustomClaims(user.uid, {role : role , mentorid : mentorid});
            await setUserRoleAndMentoridForMentor(user.uid,role,mentorid);
            //force token to refresh after setting custom claims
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

            //Token MUST BE REFRESHED after adding custom claims or else
            //it will result in auth/invalid-user-token error
            await setUserCustomClaims(user.uid, {role : role , parentphone : parentphone});
            
            //force token to refresh after setting custom claims
            const refreshedToken = await user.getIdToken(true);
            

            await updateProfile(user, { role, parentphone: parentphone || null });

            const newParentUser = { email, parentphone, role };
            await addParentToDB(newParentUser);

            return res.status(200).json({ success: true, message: "Parent profile created!", data: newParentUser });
        }
    } catch (error) {
        console.error(error);

        if (error.code === "auth/email-already-in-use") {
            return res.status(401).json({ error: { code: 401, message: "Email already exists!" } });
        }

        return res.status(500).json({ error: { code: 500, message: "Internal server error" } });
    }
};
