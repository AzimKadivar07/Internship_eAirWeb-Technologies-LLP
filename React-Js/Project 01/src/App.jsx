import React from 'react'
import Jobs from './Cards.jsx'
import './App.css'
import { BriefcaseBusiness } from 'lucide-react'
const App = () => {
  return (
    <div className='App'> 
      <div className="heading">
                <h1>
                   <BriefcaseBusiness size={30} color="black" />
                  Latest Job Openings</h1>
            </div>
    <div>
      <Jobs Card='Card 1'
        company="Amazon"
        role="Software Developer"
        type="Full Time"
        mode="On Site"
        salary="$45/hr"
        location="Seattle, USA"
        posted="5 Days Ago"
        img="https://images.openai.com/static-rsc-4/45ATB0bS_Qu2kFOu1wV8OR3zScMd2vmFjirZMDaOLlLusISWZ32_fnSLaPPwDq4SWhxOu5MRAyy5k8RWZhDy7fMkYTEtDv5sesIoKX628h65PbfKBCfvYWzFs52mRnyi1LWyzajqVZY-JBlPL1w3KWHzhMnADQjFyL44eK8vBDWQXsSOcl8RZTMAsuND4aYN?purpose=fullsize" alt="Amazon Logo" />
      <Jobs Card='Card 2' img="https://freelogopng.com/images/all_img/1657952641google-logo-png-image.png" alt="Google Logo"
        company="Google"
        role="UI/UX Designer"
        type="Full Time"
        mode="Remote"
        salary="$50/hr"
        location="New York, USA"
        posted="3 Days Ago" />
      <Jobs Card='Card 3' img="https://static.vecteezy.com/system/resources/previews/024/558/808/large_2x/openai-chatgpt-logo-icon-free-png.png" alt="ChatGPT Logo"
        company="OpenAI"
        role="Machine Learning Engineer"
        type="Full Time"
        mode="On-Site"
        salary="$185/hr"
        location="San Francisco, USA"
        posted="2 Days Ago" />
      <Jobs Card='Card 4' img="https://cdn.vectorstock.com/i/500p/92/34/microsoft-brand-logo-vector-46409234.jpg" alt="Microsoft Logo"
        company="Microsoft"
        role="Cloud Solutions Architect"
        type="Full Time"
        mode="On-Site"
        salary="$85/hr"
        location="Atlanta, USA"
        posted="1 Day Ago" />
      <Jobs Card='Card 5'
        company="NVIDIA"
        role="DevOps Engineer"
        type="Full Time"
        mode="Hybrid"
        salary="$70/hr"
        location="Austin, USA"
        posted="4 Days Ago"
        img="https://www.pngarts.com/files/10/Nvidia-Logo-Download-PNG-Image.png" alt="NVIDIA Logo" />
      <Jobs Card='Card 6' img="https://tse2.mm.bing.net/th/id/OIP.XOxFfc4xB7y0d5G8Ji8kJAAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="TCS Logo"
        company="TCS"
        role="Java Developer"
        type="Full Time"
        mode="Remote"
        salary="₹4–8 LPA"
        location="Mumbai, India"
        posted="6 Days Ago" />
      <Jobs Card='Card 7' img="https://images.openai.com/static-rsc-4/0mqJM-WYn5wJBUXrzHlzjccYua7HfFUZroXkIImvDCsGQecn4XGA-zVCWvO4Wh1H8wZvypnlaS-5XGNyxBOa5sKWxZeitpllblHywJ7RvQpOcRBuDNV8ArbnfXrPw03PFkR95rEGkkztw-_Uka9HrIgqxAedAbob_Zy_M2wkqes?purpose=inline" alt="Infosys Logo"
        company="Infosys"
        role="Full Stack Developer"
        type="Full Time"
        mode="On-Site"
        salary="₹5–10 LPA"
        location="Bengaluru, India"
        posted="5 Days Ago"
      />
      <Jobs Card='Card 8' img="https://images.openai.com/static-rsc-4/w3faZTym62n_2IgyiO5Qgm4VceiwYMjH1JVuUDYAZ_qEOMnRyLbql4-quSIalKWHNXMfcDWPIb4fvsiCyaDnCp7OYHpQBIKwso2eZaBBfgeMEm6IGJqu6wv-I6_eXm-dyEcwemaJKolgQFWZECJxoFAWYIgrcLtShaM1BB830S68mwDr9lBamVyrZtlrwgGX?purpose=fullsize" alt="Wipro Logo"
        company="Wipro"
        role="Cybersecurity Analyst"
        type="Full Time"
        mode="Hybrid"
        salary="₹4–8 LPA"
        location="Pune,India"
        posted="3 Days Ago" />
      <Jobs Card='Card 9' img="https://cdn.freelogovectors.net/wp-content/uploads/2025/07/flipkart-logo-icon-freelogovectors.net_.png" alt="Flipkart Logo"
        company="Flipkart"
        role="Data Analyst"
        type="Full Time"
        mode="Remote"
        salary="₹8–15 LPA"
        location="Hyderabad, India"
        posted="2 Days Ago" />
      <Jobs Card='Card 10' img="https://tse1.mm.bing.net/th/id/OIP.8ubzPkHauvRsG_LRaw2aWQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Zoho Logo"
        company="Zoho"
        role="Android / IOS Developer"
        type="Full Time"
        mode="On Site"
        salary="₹6–12 LPA"
        location="Chennai, India"
        posted="1 Day Ago" />
    </div>
    </div>
  )
}

export default App