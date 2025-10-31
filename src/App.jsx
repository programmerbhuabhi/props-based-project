import React from 'react'
import Card from './component/card.jsx'

const App = () => {
  const jobOpenings = [
  {
    brandLogo: "data:image/png;base64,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",
    companyName: "Meta",
    datePosted: "2 days ago",
    post: "Software Engineer - Backend",
    tag1: "Full-time",
    tag2: "Mid-level",
    pay: "$80/hr",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "5 days ago",
    post: "iOS Developer",
    tag1: "Full-time",
    tag2: "Senior-level",
    pay: "$90/hr",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "1 day ago",
    post: "Data Engineer",
    tag1: "Full-time",
    tag2: "Junior-level",
    pay: "$65/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "3 days ago",
    post: "Machine Learning Engineer",
    tag1: "Contract",
    tag2: "Senior-level",
    pay: "$100/hr",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "4 days ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Mid-level",
    pay: "$75/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "6 days ago",
    post: "Cloud Architect",
    tag1: "Full-time",
    tag2: "Senior-level",
    pay: "$95/hr",
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    datePosted: "2 days ago",
    post: "AI Research Scientist",
    tag1: "Full-time",
    tag2: "Senior-level",
    pay: "$110/hr",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "3 days ago",
    post: "Autopilot Engineer",
    tag1: "Full-time",
    tag2: "Mid-level",
    pay: "$85/hr",
    location: "Palo Alto, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/openai.com",
    companyName: "OpenAI",
    datePosted: "1 day ago",
    post: "Deep Learning Engineer",
    tag1: "Full-time",
    tag2: "Senior-level",
    pay: "$120/hr",
    location: "San Francisco, USA"
  },
  {
    brandLogo: "data:image/png;base64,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",
    companyName: "Adobe",
    datePosted: "5 days ago",
    post: "UI/UX Designer",
    tag1: "Part-time",
    tag2: "Mid-level",
    pay: "$60/hr",
    location: "New Delhi, India"
  }
];

  return (
    <div className='parent'>
      {jobOpenings.map(function (elem)
      {
        return <Card logo={elem.brandLogo} company={elem.companyName} date={elem.datePosted}
          post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/>
      })}
    </div>
  )
}
export default App