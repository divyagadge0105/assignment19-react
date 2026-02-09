import React, { useState } from "react";

function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [experience, setExperience] = useState("Fresher");
  const [skills, setSkills] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const handleNext = () => {
    if (!name || !email) return alert("Fill all fields");
    setStep(2);
  };

  const toggleSkill = (skill) => {
    setSkills(
      skills.includes(skill)
        ? skills.filter((s) => s !== skill)
        : [...skills, skill]
    );
  };

  if (submitted) {
    return (
      <div>
        <h2>Summary</h2>
        <p>Name: {name}</p>
        <p>Email: {email}</p>
        <p>Experience: {experience}</p>
        <p>Skills: {skills.join(", ")}</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Lab 5: Multi-Step Form</h2>

      {step === 1 && (
        <>
          <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <br />
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <br />
          <button onClick={handleNext}>Next</button>
        </>
      )}

      {step === 2 && (
        <>
          <select value={experience} onChange={(e) => setExperience(e.target.value)}>
            <option>Fresher</option>
            <option>1–3 Years</option>
            <option>3+ Years</option>
          </select>

          <div>
            <label><input type="checkbox" onChange={() => toggleSkill("React")} /> React</label>
            <label><input type="checkbox" onChange={() => toggleSkill("Java")} /> Java</label>
            <label><input type="checkbox" onChange={() => toggleSkill("Python")} /> Python</label>
          </div>

          <button onClick={() => setSubmitted(true)}>Submit</button>
        </>
      )}
    </div>
  );
}

export default MultiStepForm;
