import React from 'react'

<<<<<<< HEAD
const StudentDashboard = () => {
    const tileHeaderStyle = {fontSize: "20", padding: "5px", marginTop: "0",color: "white", backgroundColor: "#215681", borderTopLeftRadius: "5px", borderTopRightRadius: "5px",textAlign: "center"};
    return (
        <div style={{color: "#215681",width: "1100px",margin: "auto", backgroundColor: "#FFFFFF",borderRadius: "6px", boxShadow: "5px 5px 5px rgba(0, 0, 0, 0), 0 0 5px #ccc", padding: "20px",marginTop: "20px"}}>
            <h2 style={{textAlign: "center", margin: "0"}}>Student Information</h2>
            <section style={{display: "flex",fontSize: "18px", justifyContent: "space-evenly"}}>
                <img style={{width: "120px", height: "120px", padding: "30px"}} alt='profile pic'></img>
                <div style={{margin: "10px 0px"}}>
                    <p>Name: John Doe</p>
                    <p>Class: Third Year B.Tech</p>
                    <p>Course: Computer Science and Artificial Intelligence</p>
                    <p>Phone No.: +91 8856079256</p>
                </div>
                <div style={{margin: "10px 0px 10px 20px"}}>
                    <p>PRN: 20UAI006</p>
                    <p>Semester: 8</p>
                    <p>Department: Computer Science and AIML</p>
                    <p>Email Address: admin@example.com</p>
=======
const StudentInfo = () => {
    const tileHeaderStyle = {fontSize: "20", padding: "5px", marginTop: "0",color: "white", backgroundColor: "#215681", borderTopLeftRadius: "5px", borderTopRightRadius: "5px",textAlign: "center"};
    return (
        <>
            <h4 style={{textAlign: "center", margin: "0"}}>Student Information</h4>
            <section className='section' style={{display: "flex"}}>
                <div style={{border: "solid #215681 1px", width:  '100%', borderRadius: '6px', margin: "5px", backgroundColor: "white"}}>
                    <p style={{...tileHeaderStyle,marginBottom: "5px"}}><strong>Technical Skills</strong></p>
                    {
                        ["C","C++","Java","HTML","CSS","Javascript","MERN","MEAN","Docker"].map((p)=>(
                            <p href={p} style={{textDecoration: "none",borderRadius: "4px",border: "solid #215681 1px", padding: "0px 5px",display:"inline", margin: "5px"}}>{p}</p>
                        ))
                    }
>>>>>>> d1673631cc42d39e263879be26939a0543883cc6
                </div>
            </section>
            <section className='section' style={{display: "flex"}}>
                <div style={{border: "solid #215681 1px", width:  '35%', borderRadius: '6px', margin: "5px", backgroundColor: "white"}}>
                    <p style={tileHeaderStyle}><strong>Competitive Programming Ratings</strong></p>
                    {
                        [{name: "HackerRank",ratingStyle: "Stars", rating: "5",profile: "https://www.hackerrank.com"},
                        {name: "Code Chef",ratingStyle: "Rating", rating: "1691",profile: "https://www.codechef.com"},
                        {name: "CodeForces",ratingStyle: "Rating", rating: "5",profile: "https://www.codeforces.com"},
                        {name: "HackerEarth",ratingStyle: "Stars", rating: "5",profile: "https://www.hackerearth.com"}
                        ].map((p)=>(
                            <div style={{color: "#215681", boxShadow: "5px 5px 5px rgba(0, 0, 0, 0), 0 0 5px #ccc", padding: "10px", margin: "10px",backgroundColor: "white"}}>
                                <div style={{display: "flex", justifyContent: "space-between", padding: "0 20px"}}>
                                    <p style={{width: "80px",margin: "0", padding: "0"}}><strong>{p.name}</strong></p>
                                    <span style={{width: "90px",margin: "0", padding: "0"}}>{`${p.ratingStyle}: ${p.rating}`}</span>
                                <a href={p.profile} style={{textDecoration: "none",borderRadius: "4px",border: "solid #215681 1px", padding: "0px 5px"}}>Profile</a>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div style={{border: "solid #215681 1px", width:  '70%', borderRadius: '6px', margin: "5px"}}>
                    <p style={tileHeaderStyle}><strong>Certificates of Activities</strong></p>
                    <div style={{display: "flex",justifyContent: "center"}}>
                    {
                        ["All","Competitions","Hackathons","Volunteering","Open Source"].map((n)=>(
                            <span style={{border: "solid #215681 1px", margin: "auto 5px", padding: "0 4px"}}>{n}</span>
                        ))
                    }  
                    </div>
                    {
                        [{name: "Anonymous 2k24",type: "2nd Runner Up",organizer: "DKTE TEI", certificateUrl: "/"},
                        {name: "Pixathon ",type: "Participation",organizer: "NIT Goa", certificateUrl: "/"},
                        {name: "Tech Symposium",type: "Participation", organizer: "DKTE TEI", certificateUrl: "/"},
                        {name: "Hacktober Fest",type: "Contributor", organizer: "Hugging Face AI", certificateUrl: "/"}
                        ].map((p)=>(
                            <div style={{color: "#215681", boxShadow: "5px 5px 5px rgba(0, 0, 0, 0), 0 0 5px #ccc", padding: "10px", margin: "10px",backgroundColor: "white"}}>
                                <div style={{display: "flex", justifyContent: "space-between", padding: "0 20px"}}>
                                    <span style={{width: "150px"}}>{p.name}</span>
                                    <span style={{width: "150px"}}>{p.type}</span>
                                    <span style={{width: "150px"}}>{p.organizer}</span>
                                    <a href={p.certificateUrl} style={{textDecoration: "none",margin: "0 20px",borderRadius: "4px",border: "solid #215681 1px", padding: "0px 5px"}}>View Certificate</a>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </section>
            <section>
            <div style={{border: "solid #215681 1px", borderRadius: '6px', margin: "5px"}}>
                <p style={tileHeaderStyle}><strong>Projects</strong></p>
                <div style={{display: "flex", flexWrap: "wrap",justifyContent: "center"}}>

                {[
                    {
                        "title": "E-commerce Website",
                        "description": "Developed an e-commerce website for selling various products. Implemented user authentication, product catalog, shopping cart functionality, and payment gateway integration.",
                        "team_size": 5,
                        "duration": "6 months",
                        "github_repo": "https://github.com/example/e-commerce-website",
                        "deployed_link": "https://www.examplestore.com"
                    },
                    {
                        "title": "Social Media Analytics",
                        "description": "Built a social media analytics tool for monitoring and analyzing social media trends. Integrated with popular social media platforms and provided insightful analytics reports.",
                        "team_size": 4,
                        "duration": "4 months",
                        "github_repo": "https://github.com/example/social-media-analytics-tool",
                        "deployed_link": "https://analytics.example.com"
                    },
                    {
                        "title": "Health & Fitness App",
                        "description": "Created a health and fitness app that tracks users' workouts, diet plans, and provides personalized recommendations. Implemented features for setting fitness goals and progress tracking.",
                        "team_size": 6,
                        "duration": "8 months",
                        "github_repo": "https://github.com/example/health-fitness-app",
                        "deployed_link": "https://fitapp.example.com"
                    },
                    {
                        "title": "Online Learning Platform",
                        "description": "Developed an online learning platform offering courses on various subjects. Included features such as video lectures, quizzes, assignments, and progress tracking.",
                        "team_size": 7,
                        "duration": "10 months",
                        "github_repo": "https://github.com/example/online-learning-platform",
                        "deployed_link": "https://learn.example.com"
                    }
                    ].map((p)=>(
                            <div style={{color: "#215681", boxShadow: "5px 5px 5px rgba(0, 0, 0, 0), 0 0 5px #ccc", padding: "10px", margin: "10px",backgroundColor: "white", width: "47%"}}>
                                <div style={{display: "flex", justifyContent: "space-even", padding: "0 20px"}}>
                                    <p style={{width: "200px", margin: "0", padding: "0"}}><strong>{p.title}</strong></p>
                                    <a href={p.github_repo} style={{width: "150px"}}>GitHub Repository</a>
                                    <a href={p.deployed_link} style={{width: "110px"}}>Deployed Link</a>
                                </div>
                                <p style={{margin: "5px 20px"}}>
                                    {p.description}
                                </p>
                            </div>
                        ))
                    }
                </div>
                </div>
            </section>
<<<<<<< HEAD
        </div>
    )
}

export default StudentDashboard
=======
        {/* </div> */}

        </>
    )
}

export default StudentInfo
>>>>>>> d1673631cc42d39e263879be26939a0543883cc6
