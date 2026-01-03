import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";

/* ================= MAIN PAGES ================= */
import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Technologies from "./Pages/Technologies";
import Applications from "./Pages/Applications";
import Contact from "./Pages/Contact";
import Industries from "./Pages/Industries";
import Clients from "./Pages/Clients";
import HireUs from "./Pages/HireUs";

/* ================= COMPANY ================= */
import AboutCompany from "./Components/company/AboutCompany";
import Careers from "./Components/company/Careers";
import SuccessStories from "./Components/company/SuccessStories";
import EmployeesSpeak from "./Components/company/EmployeesSpeak";
import ManagerMessage from "./Components/company/ManagerMessage";
import BoardOfDirectors from "./Components/company/BoardOfDirectors";
import CompanyRegistration from "./Components/company/CompanyRegistration";

/* ================= SERVICES ================= */
import ProductDevelopment from "./Components/Services/ProductDevelopment";
import WebApplications from "./Components/Services/WebApplications";
import MobileAppDevelopment from "./Components/Services/MobileAppDevelopment";
import AIBasedProjects from "./Components/Services/AIBasedProjects";
import WebDesignDeployment from "./Components/Services/WebDesignDeployment";
import PhDAssistance from "./Components/Services/PhDAssistance";
import PaperPublications from "./Components/Services/PaperPublications";
import TechnicalTraining from "./Components/Services/TechnicalTraining";

/* ================= TECHNOLOGIES ================= */
import PythonFullStack from "./Components/Technologies/PythonFullStack";
import JavaFullStack from "./Components/Technologies/JavaFullStack";
import MERNFullStack from "./Components/Technologies/MERNFullStack";
import Frontend from "./Components/Technologies/Frontend";

import AIMachineLearning from "./Components/Technologies/AIMachineLearning";
import AIDataScience from "./Components/Technologies/AIDataScience";
import GenerativeAI from "./Components/Technologies/GenerativeAI";
import DeepLearning from "./Components/Technologies/DeepLearning";

import CloudComputing from "./Components/Technologies/CloudComputing";
import AWS from "./Components/Technologies/AWS";
import CyberSecurity from "./Components/Technologies/CyberSecurity";

import IoT from "./Components/Technologies/IoT";
import EmbeddedSystems from "./Components/Technologies/EmbeddedSystems";

import EEEMatlab from "./Components/Technologies/EEEMatlab";
import ECEMatlab from "./Components/Technologies/ECEMatlab";
import VLSI from "./Components/Technologies/VLSI";

/* ================= INDUSTRIES ================= */
import Healthcare from "./Components/Industries/Healthcare";
import Retail from "./Components/Industries/Retail";
import RealEstate from "./Components/Industries/RealEstate";
import Manufacturing from "./Components/Industries/Manufacturing";
import EducationELearning from "./Components/Industries/EducationELearning";
import Logistics from "./Components/Industries/Logistics";
import TravelHospitality from "./Components/Industries/TravelHospitality";
import Robotics from "./Components/Industries/Robotics";

/* ================= APP ROUTES ================= */

export default function App() {
  return (
    <Routes>

      {/* ===== MAIN ROUTES ===== */}
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/about" element={<Layout><About /></Layout>} />
      <Route path="/services" element={<Layout><Services /></Layout>} />
      <Route path="/technologies" element={<Layout><Technologies /></Layout>} />
      <Route path="/industries" element={<Layout><Industries /></Layout>} />
      <Route path="/applications" element={<Layout><Applications /></Layout>} />
      <Route path="/contact" element={<Layout><Contact /></Layout>} />
      <Route path="/clients" element={<Layout><Clients /></Layout>} />
      <Route path="/hire-us" element={<Layout><HireUs /></Layout>} />

      {/* ===== COMPANY ===== */}
      <Route path="/company/about" element={<Layout><AboutCompany /></Layout>} />
      <Route path="/company/careers" element={<Layout><Careers /></Layout>} />
      <Route path="/company/success-stories" element={<Layout><SuccessStories /></Layout>} />
      <Route path="/company/employees-speak" element={<Layout><EmployeesSpeak /></Layout>} />
      <Route path="/company/manager-message" element={<Layout><ManagerMessage /></Layout>} />
      <Route path="/company/board-of-directors" element={<Layout><BoardOfDirectors /></Layout>} />
      <Route path="/company/registration" element={<Layout><CompanyRegistration /></Layout>} />

      {/* ===== SERVICES ===== */}
      <Route path="/services/product-development" element={<Layout><ProductDevelopment /></Layout>} />
      <Route path="/services/web-applications" element={<Layout><WebApplications /></Layout>} />
      <Route path="/services/mobile-app-development" element={<Layout><MobileAppDevelopment /></Layout>} />
      <Route path="/services/ai-projects" element={<Layout><AIBasedProjects /></Layout>} />
      <Route path="/services/web-design-deployment" element={<Layout><WebDesignDeployment /></Layout>} />
      <Route path="/services/phd-assistance" element={<Layout><PhDAssistance /></Layout>} />
      <Route path="/services/paper-publications" element={<Layout><PaperPublications /></Layout>} />
      <Route path="/services/technical-training" element={<Layout><TechnicalTraining /></Layout>} />

      {/* ===== TECHNOLOGIES ===== */}
      <Route path="/technologies/python-full-stack" element={<Layout><PythonFullStack /></Layout>} />
      <Route path="/technologies/java-full-stack" element={<Layout><JavaFullStack /></Layout>} />
      <Route path="/technologies/mern-full-stack" element={<Layout><MERNFullStack /></Layout>} />
      <Route path="/technologies/frontend" element={<Layout><Frontend /></Layout>} />

      <Route path="/technologies/ai-machine-learning" element={<Layout><AIMachineLearning /></Layout>} />
      <Route path="/technologies/ai-data-science" element={<Layout><AIDataScience /></Layout>} />
      <Route path="/technologies/generative-ai" element={<Layout><GenerativeAI /></Layout>} />
      <Route path="/technologies/deep-learning" element={<Layout><DeepLearning /></Layout>} />

      <Route path="/technologies/cloud-computing" element={<Layout><CloudComputing /></Layout>} />
      <Route path="/technologies/aws" element={<Layout><AWS /></Layout>} />
      <Route path="/technologies/cyber-security" element={<Layout><CyberSecurity /></Layout>} />

      <Route path="/technologies/iot" element={<Layout><IoT /></Layout>} />
      <Route path="/technologies/embedded-systems" element={<Layout><EmbeddedSystems /></Layout>} />

      <Route path="/technologies/eee-matlab" element={<Layout><EEEMatlab /></Layout>} />
      <Route path="/technologies/ece-matlab" element={<Layout><ECEMatlab /></Layout>} />
      <Route path="/technologies/vlsi" element={<Layout><VLSI /></Layout>} />

      {/* ===== INDUSTRIES ===== */}
      <Route path="/industries/healthcare" element={<Layout><Healthcare /></Layout>} />
      <Route path="/industries/retail" element={<Layout><Retail /></Layout>} />
      <Route path="/industries/real-estate" element={<Layout><RealEstate /></Layout>} />
      <Route path="/industries/manufacturing" element={<Layout><Manufacturing /></Layout>} />
      <Route path="/industries/education-elearning" element={<Layout><EducationELearning /></Layout>} />
      <Route path="/industries/logistics" element={<Layout><Logistics /></Layout>} />
      <Route path="/industries/travel-hospitality" element={<Layout><TravelHospitality /></Layout>} />
      <Route path="/industries/robotics" element={<Layout><Robotics /></Layout>} />

    </Routes>
  );
}
