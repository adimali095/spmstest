import React, { useState } from 'react';

const MyForm = () => {
  const [formData, setFormData] = useState({
    prn: '00000000',
    competitionName: '',
    dateOfCompletion: '',
    organizingInstitution: '',
    levelOfCompetition: '',
    typeOfCompetition: '',
    typeOfCertificate: '',
    certificateFile: null,
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    if (name === 'certificateFile') {
      setFormData({ ...formData, [name]: event.target.files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent default form submission behavior
    // Handle form submission logic here (e.g., send data to server)
    console.log('Form data:', formData);
  };

  return (
    <form style={{ margin: '20px', padding: '20px', border: '1px solid #ddd' }} onSubmit={handleSubmit}>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1, marginRight: '20px' }}>
          <label htmlFor="prn" style={{ display: 'block', marginBottom: '10px' }}>
            Student PRN:
          </label>
          <input
            type="number"
            id="prn"
            name="prn"
            value={formData.prn}
            onChange={handleInputChange}
            style={{ width: '100%', padding: '5px', marginBottom: '10px' }}
          />
          <label
            htmlFor="organizingInstitution"
            style={{ display: 'block', marginBottom: '10px' }}
          >
            Organizing Institution:
          </label>
          <input
            type="text"
            id="organizingInstitution"
            name="organizingInstitution"
            value={formData.organizingInstitution}
            onChange={handleInputChange}
            style={{ width: '100%', padding: '5px', marginBottom: '10px' }}
          />
          <label htmlFor="typeOfCompetition" style={{ display: 'block', marginBottom: '10px' }}>
            Type of Competition:
          </label>
          <select
            id="typeOfCompetition"
            name="typeOfCompetition"
            value={formData.typeOfCompetition}
            onChange={handleInputChange}
            style={{ width: '100%', padding: '5px', marginBottom: '10px' }}
          >
            <option value="">Select Type</option>
            <option value="technical">Technical</option>
            <option value="non-technical">Non-Technical</option>
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label htmlFor="competitionName" style={{ display: 'block', marginBottom: '10px' }}>
            Competition Name:
          </label>
          <input
            type="text"
            id="competitionName"
            name="competitionName"
            value={formData.competitionName}
            onChange={handleInputChange}
            style={{ width: '100%', padding: '5px', marginBottom: '10px' }}
          />
          <label htmlFor="dateOfCompletion" style={{ display: 'block', marginBottom: '10px' }}>
            Date of Completion:
          </label>
          <input
            type="date"
            id="dateOfCompletion"
            name="dateOfCompletion"
            value={formData.dateOfCompletion}
            onChange={handleInputChange}
            style={{ width: '100%', padding: '5px', marginBottom: '10px' }}
          />
          <label htmlFor="levelOfCompetition" style={{ display: 'block', marginBottom: '10px' }}>
            Level of Competition:
          </label>
          <input
            type="text"
            id="levelOfCompetition"
            name="levelOfCompetition"
            value={formData.levelOfCompetition}
            onChange={handleInputChange}
            style={{ width: '100%', padding: '5px', marginBottom: '10px' }}
          />
        </div>
      </div>
      <div style={{ display: 'flex' }}>
        <label htmlFor="typeOfCertificate" style={{ flex: 1, marginRight: '20px' }}>
          Type of Certificate:
        </label>
        <select
          id="typeOfCertificate"
          name="typeOfCertificate"
          value={formData.typeOfCertificate}
          onChange={handleInputChange}
          style={{ flex: 1, padding: '5px', marginBottom: '10px' }}
        >
          <option value="">Select Type</option>
          <option value="participation">Participation</option>
          <option value="rank">Rank</option>
          <option value="volunteering">Volunteering</option>
        </select>
        <label htmlFor="certificateFile" style={{ flex: 1, marginLeft: '20px' }}>
          Certificate:
        </label>
        <input
          type="file"
          id="certificateFile"
          name="certificateFile"
          onChange={handleInputChange}
          style={{ flex: 1, padding: '5px', marginBottom: '10px' }}
        />
      </div>
      <div style={{display: "flex", justifyContent: "center"}}>
        <button type="submit" style={{ marginTop: '20px' }} className='custom-button'>
            Submit
        </button>
      </div>
    </form>
  );
};

export default MyForm;
