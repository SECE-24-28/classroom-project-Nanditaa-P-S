import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import "./App.css";


import RegistrationForm from "./registration-form/registration-form-component";



function App() {
  

  const IndexPage = () => {
    return (
      <div
        style={{
          padding: "80px 20px",
          textAlign: "center",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          minHeight: "400px",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>🏠 Home Page</h1>
        <p style={{ fontSize: "1.5rem", opacity: 0.9 }}>
          This is the index route for /leetcode
        </p>
      </div>
    );
  };

  return (
    <div>
      <Routes>
        {/* ⭐ ONLY THIS ONE RUNS */}
        <Route path="/" element={<RegistrationForm />} />

        {/* ==========================
             OTHER ROUTES (Commented)
           ========================== */}

        {/*
        <Route path="/eshwar" element={<HelloWorldComponent />} />
        <Route path="/our-promise" element={<OurPromisesComponent />} />
        <Route path="/" element={<TrustedbyComponent />} />

        <Route path="/leetcode/:id" element={<SymbolOfExcellenceComponent />} />
        <Route path="*" element={<FourOFourComponent />} />
        <Route path="/use-state-practice" element={<UseStateComponent />} />
        <Route path="/use-state-form" element={<UsestateformComponent />} />
        <Route
          path="/addition-operation"
          element={<AdditionOperationComponent />}
        />
        */}
      </Routes>

      {/*  
        ============================
              COMPONENT LIST
        ============================

        Uncomment any section below when you want to view it.
      */}

      {/*
      <HelloWorldComponent />
      <FlexBoxComponent />
      <LeadersTomorrowComponent />
      <SymbolOfExcellenceComponent />
      <PositionExampleComponent />
      <PostionComponent />
      <TrustedbyComponent />
      <OurPromise />
      <FlexWrapComponent />
      <OurPromisesComponent />
      <ImpactAtGlance />
      <PropsPractice name="Sai" mobile="14234423243" />
      <PropsPractice name="Ragu" mobile="232332231231" />
      <PropsPracticeTwo data={arr1} />
      */}
    </div>
  );
}

export default App;