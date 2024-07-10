import React, { useState } from 'react';

const ProjectForm = () => {
  const [projectData, setProjectData] = useState({
    projectTitle: '',
    startDate: '',
    endDate: '',
    teamIndividual: '',
    githubRepo: '',
    hostedLink: '',
    projectDescription: '',
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setProjectData({ ...projectData, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent default form submission behavior
    // Handle form submission logic here (e.g., send data to server)
    console.log('Project data:', projectData);
  };

  return (
    <form style={{ margin: '20px', padding: '20px', border: '1px solid #ddd' }} onSubmit={handleSubmit}>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1, marginRight: '20px' }}>
          <label htmlFor="projectTitle" style={{ display: 'block', marginBottom: '10px' }}>
            Project Title:
          </label>
          <input
            type="text"
            id="projectTitle"
            name="projectTitle"
            value={projectData.projectTitle}
            onChange={handleInputChange}
            style={{ width: '100%', padding: '5px', marginBottom: '10px' }}
          />
          <label htmlFor="startDate" style={{ display: 'block', marginBottom: '10px' }}>
            Start Date:
          </label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={projectData.startDate}
            onChange={handleInputChange}
            style={{ width: '100%', padding: '5px', marginBottom: '10px' }}
          />
          <label htmlFor="endDate" style={{ display: 'block', marginBottom: '10px' }}>
            End Date:
          </label>
          <input
            type="date"
            id="endDate"
            name="endDate"
            value={projectData.endDate}
            onChange={handleInputChange}
            style={{ width: '100%', padding: '5px', marginBottom: '10px' }}
          />
          <label htmlFor="teamIndividual" style={{ display: 'block', marginBottom: '10px' }}>
            Team/Individual:
          </label>
          <select
            id="teamIndividual"
            name="teamIndividual"
            value={projectData.teamIndividual}
            onChange={handleInputChange}
            style={{ width: '100%', padding: '5px', marginBottom: '10px' }}
          >
            <option value="">Select Type</option>
            <option value="team">Team</option>
            <option value="individual">Individual</option>
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label htmlFor="githubRepo" style={{ display: 'block', marginBottom: '10px' }}>
            Github Repo:
          </label>
          <input
            type="text"
            id="githubRepo"
            name="githubRepo"
            value={projectData.githubRepo}
            onChange={handleInputChange}
            style={{ width: '100%', padding: '5px', marginBottom: '10px' }}
          />
          <label htmlFor="hostedLink" style={{ display: 'block', marginBottom: '10px' }}>
            Hosted Link:
          </label>
          <input
            type="text"
            id="hostedLink"
            name="hostedLink"
            value={projectData.hostedLink}
            onChange={handleInputChange}
            style={{ width: '100%', padding: '5px', marginBottom: '10px' }}
          />
          <label htmlFor="projectDescription" style={{ display: 'block' }}>
            Project Description:
          </label>
          <textarea
            id="projectDescription"
            name="projectDescription"
            value={projectData.projectDescription}
            onChange={handleInputChange}
            style={{ width: '100%', height: '100px', padding: '5px' }}
          />
        </div>
      </div>
      <button type="submit" style={{ marginTop: '20px' }}>
        Submit
      </button>
    </form>
  );
};

export default ProjectForm;
