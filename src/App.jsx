import React from "react";
import { Routes, Route } from "react-router-dom";
import FetchApiUseEffect from "./use-effect-practice/FetchApiUseEffect";
import FurnitureComponent from "./figma-component-one/figma-component-one/furniture-component/furniture-component";
import OurPromisesComponent from "./our-promises/our-promises";
import TrustedbyComponent from "./trusted-by/trusted-by-component";
import RegistrationForm from "./registration-form/registration-form-component";
import SignupFormComponent from "./signup-form-api/signup-form-component";
import ImpactAtGlance from "./impact-at-glance/impact-at-glance-component";
import LeadersTomorrowComponent from "./leaders-tomorrow/leaders-tomorrow-component";
import SymbolOfExcellenceComponent from "./symbol-of-excellence/symbol-of-execllence-component";
import AdditionOperationComponent from "./addition-operation-in-state/addition-operation-component";
function App() {
  return (
    // <Routes>
    //   <Route path="/" element={<OurPromisesComponent />} />
    //   <Route path="/trusted" element={<TrustedbyComponent />} />
    //   <Route path="/signup" element={<SignupFormComponent />} />
    //   <Route path="/register" element={<div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh'}}><RegistrationForm /></div>} />
    //   <Route path="/furniture" element={<FurnitureComponent />} />
    //   <Route path="/fetch" element={<FetchApiUseEffect />} />
    // </Routes>
    <div>
      <LeadersTomorrowComponent />
      <SymbolOfExcellenceComponent />
      <OurPromisesComponent />
      <ImpactAtGlance />
      <TrustedbyComponent />
      <RegistrationForm />
      <AdditionOperationComponent />
    </div>
  );
}

export default App;
