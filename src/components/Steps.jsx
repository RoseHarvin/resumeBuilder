import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { TextField } from '@mui/material';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import { addResumeAPI } from '../services/allAPI';
import Swal from 'sweetalert2'

const steps = ['Basic Informations', 'Contact Details', 'Education', 'Work Experience', 'Skills & Certification', 'Review & Submit'];

const Steps = ({formData,setFormData,setIsFinished}) => {
  console.log(formData);
  const{personalData,education,experience,skills,summary} = formData

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
  // to hold input skills
  const [inputSkill,setInputSkill] = useState("")
  // for suggestion
  const suggestions = ['Java', 'DotNet', 'JavaScript', 'HTML', 'Docker', 'React', 'Angular']

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const handleAddResume = async()=>{
    try{
      const result = await addResumeAPI(formData)
      console.log(result);
     // alert("Resume created Successfully...")
      Swal.fire({
        title: 'Success!',
        text: 'Resume created successfully',
        icon: 'success',
        confirmButtonText: 'Back'
      });
      setIsFinished(true)
    }catch(err){
      Swal.fire({
        title: 'Error!',
        text: 'Do you want to continue',
        icon: 'error',
        confirmButtonText: 'Cool'
      })
    }
  }
  const renderStepContent =(step)=>{
    switch(step){
    case 0 : return (
        <div>
            <h3>Personal Details</h3>
            <div className='d-flex row'>
                <TextField value={formData?.personalData.name} onChange={e=>setFormData({...formData,personalData:
                  {...formData.personalData, name:e.target.value}})} id="standard-name" label="Name" variant="standard" />
                <TextField value={formData?.personalData.jobTitle} onChange={e=>setFormData({...formData,personalData:
                  {...formData.personalData, jobTitle:e.target.value}})} id="standard-jobtitle" label="Job Title" variant="standard" />
                <TextField value={formData?.personalData.location} onChange={e=>setFormData({...formData,personalData:
                  {...formData.personalData, location:e.target.value}})} id="standard-location" label="Location" variant="standard" />
            </div>
        </div>
    )
    case 1 : return (
        <div>
            <h3>Contact Details</h3>
            <div className='d-flex row'>
                <TextField value={formData?.personalData.email} onChange={e=>setFormData({...formData,personalData:
                  {...formData.personalData, email:e.target.value}})} id="standard-email" label="Email" variant="standard" />
                <TextField value={formData?.personalData.phoneNumber} onChange={e=>setFormData({...formData,personalData:
                  {...formData.personalData, phoneNumber:e.target.value}})} id="standard-phone" label="Phone" variant="standard" />
                <TextField value={formData?.personalData.github} onChange={e=>setFormData({...formData,personalData:
                  {...formData.personalData, github:e.target.value}})} id="standard-github" label="Github Profile Link" variant="standard" />
                <TextField value={formData?.personalData.linkedIn} onChange={e=>setFormData({...formData,personalData:
                  {...formData.personalData, linkedIn:e.target.value}})} id="standard-linkedin" label="LinkedIn Profile Link" variant="standard" />
                <TextField value={formData?.personalData.portfolio} onChange={e=>setFormData({...formData,personalData:
                  {...formData.personalData, portfolio:e.target.value}})} id="standard-portfolio" label="Portfolio Link" variant="standard" />
            </div>
        </div>
    )
    case 2 : return (
        <div>
            <h3>Education Details</h3>
            <div className='d-flex row'>
                <TextField value={formData?.education.course} onChange={e=>setFormData({...formData,education:
                  {...formData.education, course:e.target.value}})} id="standard-course" label="Course" variant="standard" />
                <TextField value={formData?.education.college} onChange={e=>setFormData({...formData,education:
                  {...formData.education, college:e.target.value}})} id="standard-college" label="College" variant="standard" />
                <TextField value={formData?.education.university} onChange={e=>setFormData({...formData,education:
                  {...formData.education, university:e.target.value}})} id="standard-university" label="University" variant="standard" />
                <TextField value={formData?.education.year} onChange={e=>setFormData({...formData,education:
                  {...formData.education, year:e.target.value}})} id="standard-year" label="Year of Passout" variant="standard" />
            </div>
        </div>
    )
    case 3 : return (
        <div>
            <h3>Professional Details</h3>
            <div className='d-flex row'>
                <TextField value={formData?.experience.jobRole} onChange={e=>setFormData({...formData,experience:
                  {...formData.experience, jobRole:e.target.value}})} id="standard-job" label="Job or Internship" variant="standard" />
                <TextField value={formData?.experience.company} onChange={e=>setFormData({...formData,experience:
                  {...formData.experience, company:e.target.value}})} id="standard-company" label="Company Name" variant="standard" />
                <TextField value={formData?.experience.location} onChange={e=>setFormData({...formData,experience:
                  {...formData.experience, location:e.target.value}})} id="standard-joblocation" label="Location" variant="standard" />
                <TextField value={formData?.experience.duration} onChange={e=>setFormData({...formData,experience:
                  {...formData.experience, duration:e.target.value}})} id="standard-duration" label="Duration" variant="standard" />
            </div>
        </div>
    )
    case 4 : return (
        <div>
            <h3>Skills</h3>
            <Box sx={{ width: '100%' }}>
             <Stack spacing={2}>
                <TextField onChange={e=>setInputSkill(e.target.value)} 
                id="standard-duration" label="Add Skill" variant="standard" />
                <Button onClick={()=>addSkill(inputSkill)} sx={{maxWidth:'40px'}}
                 variant='text'>Add</Button>
             </Stack>
             <div>
                <h5>Suggestions: </h5>
                {suggestions.map((item)=>(
                  <Button onClick={()=>addSkill(item)} variant='outlined' size='small' className='m-2'>{item}</Button>))}
             </div>
             <div>
              <h5>Added Skills:</h5>
              {
                skills.length>0 ? skills.map((item,index)=>(
                  <span key={index} className='btn btn-primary me-2'>{item}{" "}<button className='btn' 
                  onClick={()=>handleRemoveSlill(item)}>X</button></span>
                )) :""
              }
             </div>
            </Box>
        </div>
    )
    case 5 : return (
        
        <div>
            <h3>Professional Summary</h3>
                <div className='d-flex row p-3'>
                    <TextField
                        value={formData?.summary} onChange={e=>setFormData({...formData,summary:e.target.value})}
                        id="standard-multiline-static"
                        label="Write a short Summary of Yourself"
                        multiline
                        rows={4}
                        defaultValue="Eg: I am a Passionate Professional Full Stack Developer..."
                        variant="standard"
                    />
                </div>
        </div>
    )
    default : return Null
    }
  }

  const addSkill=(skill)=>{
    console.log(skill);
    if(formData.skills.includes(skill)){
      alert("Skill already exist...")
    }else{
      // add new skill
      setFormData(data=>({...data,skills:[...data.skills,skill]}))
    }
  }

  const handleRemoveSlill=(data)=>{
    setFormData({...formData,skills:skills.filter(item=>item!==data)})
  }

  return (
    <div>
        <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
        //   if (isStepOptional(index)) {
        //     labelProps.optional = (
        //       <Typography variant="caption">Optional</Typography>
        //     );
        //   }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          <Box>
            {renderStepContent(activeStep)}
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            <Button>
              {activeStep === steps.length - 1 ? 
              (
                <Button onClick={handleAddResume}>Finish</Button>
              )
              :
              (
                <Button onClick={handleNext}>Next</Button>
              )
              }
            </Button>
          </Box>
        </React.Fragment>
      )}
    </Box>
    </div>
  )
}

export default Steps