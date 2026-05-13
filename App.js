import React, { useState } from "react";
import "./App.css";

const navSections = [
  { id: "overview", label: "Overview" },
  { id: "demographics", label: "Demographics" },
  { id: "careTeam", label: "Care Team" },
  { id: "problems", label: "Diagnoses & Problems" },
  { id: "meds", label: "Medications & Allergies" },
  { id: "neuroHistory", label: "Neurology History" },
  { id: "labs", label: "Key Labs & CSF" },
  { id: "imaging", label: "Imaging & Tests" },
  { id: "social", label: "Social & Functional" },
];

function Sidebar({ selected, setSelected }) {
  const [open, setOpen] = useState(true);

  return (
    <div className={`sidebar ${open ? "open" : "collapsed"}`}>
      <div className="sidebar-header">
        <button
          className="toggle-btn"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
        {open && <span className="sidebar-title">Kyle Berry Records</span>}
      </div>
      <div className="sidebar-items">
        {navSections.map((s) => (
          <button
            key={s.id}
            className={`nav-item ${selected === s.id ? "active" : ""}`}
            onClick={() => setSelected(s.id)}
          >
            {open ? s.label : s.label.charAt(0)}
          </button>
        ))}
      </div>
    </div>
  );
}

function SectionCard({ title, children }) {
  return (
    <div className="section-card">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

function App() {
  const [selected, setSelected] = useState("overview");

  const renderContent = () => {
    switch (selected) {
      case "overview":
        return (
          <SectionCard title="Clinical Overview">
            <p>
              36-year-old male with Parkinson’s disease and long-standing gait
              disorder, followed previously by IU Health neurology and now
              with Ascension neurology. Symptoms include tremor, spasticity,
              gait disturbance, constipation, orthostatic dizziness, and
              depression; extensive autoimmune/infectious/metabolic workup,
              CSF, and brain/cervical MRI have been unrevealing.
            </p>
            <ul>
              <li>Primary diagnosis: Parkinson’s disease (levodopa responsive).</li>
              <li>Key issues: motor symptoms, severe constipation, depression, light tobacco use.</li>
              <li>Care: transitioning to new primary care; neurology with Dr. Nancy Frappier (Ascension) plus prior IU Health team.</li>
            </ul>
          </SectionCard>
        );

      case "demographics":
        return (
          <SectionCard title="Demographics & Contact">
            <table className="info-table">
              <tbody>
                <tr>
                  <th>Full Name</th>
                  <td>Kyle Matthew Berry</td>
                </tr>
                <tr>
                  <th>Date of Birth</th>
                  <td>03/28/1989 (Age 36)</td>
                </tr>
                <tr>
                  <th>Sex</th>
                  <td>Male</td>
                </tr>
                <tr>
                  <th>Race / Ethnicity</th>
                  <td>White / Not Hispanic or Latino</td>
                </tr>
                <tr>
                  <th>Marital Status</th>
                  <td>Married</td>
                </tr>
                <tr>
                  <th>Address</th>
                  <td>1205 S Locke St, Kokomo, IN 46902-1742</td>
                </tr>
                <tr>
                  <th>Primary Phone</th>
                  <td>765-319-8757 (home)</td>
                </tr>
                <tr>
                  <th>Mobile</th>
                  <td>574-601-5652</td>
                </tr>
                <tr>
                  <th>Email</th>
                  <td>kylematthewberry@gmail.com</td>
                </tr>
                <tr>
                  <th>Language</th>
                  <td>English</td>
                </tr>
                <tr>
                  <th>Prior Occupation</th>
                  <td>
                    Transmission factory worker (KTP, Kokomo, IN); now not
                    working due to neurologic disability.
                  </td>
                </tr>
              </tbody>
            </table>
          </SectionCard>
        );

      case "careTeam":
        return (
          <SectionCard title="Care Team">
            <table className="info-table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Name</th>
                  <th>Organization</th>
                  <th>Location / Phone</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Primary Care</td>
                  <td>Philip G. Johnson, MD</td>
                  <td>Ascension – FCA Family Health & Wellness Center</td>
                  <td>1765 E Lincoln Rd, Kokomo, IN 46902 — 765-236-8380</td>
                </tr>
                <tr>
                  <td>Current Neurology</td>
                  <td>Nancy Frappier, MD</td>
                  <td>Ascension (Neurology)</td>
                  <td>Ascension network (local to patient)</td>
                </tr>
                <tr>
                  <td>Prior Neurology Attending</td>
                  <td>Michael A. Hans, MD</td>
                  <td>IU Health – Neuro IMR GH 3200</td>
                  <td>355 W 16th St Ste 3200, Indianapolis, IN 46202</td>
                </tr>
                <tr>
                  <td>Prior Neurology Resident</td>
                  <td>Sumeet Toor, MD</td>
                  <td>IU Health / Reid Health Physicians Associates</td>
                  <td>1050 Reid Pkwy, Richmond, IN 47374 — 765-939-7711</td>
                </tr>
                <tr>
                  <td>Pharmacy</td>
                  <td>Walmart Pharmacy #1962</td>
                  <td>Outpatient Pharmacy</td>
                  <td>1920 E Markland Ave, Kokomo, IN 46901-6236</td>
                </tr>
                <tr>
                  <td>Emergency Contact</td>
                  <td>Rochelle Berry</td>
                  <td>Spouse</td>
                  <td>Lives with patient</td>
                </tr>
              </tbody>
            </table>
          </SectionCard>
        );

      case "problems":
        return (
          <SectionCard title="Diagnoses & Problem List">
            <h3>Neurologic</h3>
            <ul>
              <li>Parkinson’s disease (levodopa responsive; diagnosed 2023).</li>
              <li>Spasticity and spastic paraparesis with gait abnormality.</li>
              <li>Tremor (upper extremities; prominent clinically).</li>
            </ul>
            <h3>Psychiatric</h3>
            <ul>
              <li>Depression (contributing to hypersomnia and motivation).</li>
              <li>Generalized anxiety disorder (historical diagnosis).</li>
            </ul>
            <h3>Gastrointestinal / Colorectal</h3>
            <ul>
              <li>Constipation (severe; improved with laxatives).</li>
              <li>Hemorrhoids.</li>
              <li>Painless rectal bleeding (evaluated with colonoscopy; no major pathology reported).</li>
            </ul>
            <h3>Cardiopulmonary / Other</h3>
            <ul>
              <li>Intermittent palpitations.</li>
              <li>Dyspnea on exertion and atypical chest pain (cardiac workup normal).</li>
            </ul>
            <h3>Substance Use</h3>
            <ul>
              <li>Tobacco use: light, active (4 or fewer cigarettes per day, &lt;1/4 pack/day).</li>
              <li>Remote methamphetamine and cocaine use; past marijuana use.</li>
            </ul>
          </SectionCard>
        );

      case "meds":
        return (
          <SectionCard title="Medications & Allergies">
            <h3>Current / Recent Medications</h3>
            <table className="info-table">
              <thead>
                <tr>
                  <th>Medication</th>
                  <th>Typical Dose / Schedule</th>
                  <th>Indication</th>
                  <th>Status</th>
                  <th>Prescriber (Origin)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Carbidopa-Levodopa 25/100 mg</td>
                  <td>1 tablet by mouth four times daily</td>
                  <td>Parkinson’s disease</td>
                  <td>Active; strong symptomatic benefit but adherence affected by hypersomnia</td>
                  <td>Neurology (IU Health; Dr. Hans)</td>
                </tr>
                <tr>
                  <td>Citalopram</td>
                  <td>Daily (dose per Rx)</td>
                  <td>Depression</td>
                  <td>Active/ordered; use has been inconsistent</td>
                  <td>Neurology / prior provider</td>
                </tr>
                <tr>
                  <td>Fluoxetine 10 mg capsule</td>
                  <td>1 capsule daily</td>
                  <td>Depression</td>
                  <td>Ordered 2025; intermittent use</td>
                  <td>Dr. Michael Hans (IU Health)</td>
                </tr>
                <tr>
                  <td>Miralax / osmotic laxative</td>
                  <td>As needed</td>
                  <td>Constipation</td>
                  <td>Active; effective symptom relief</td>
                  <td>Outpatient / OTC plan</td>
                </tr>
                <tr>
                  <td>Bisacodyl (Gentle Laxative)</td>
                  <td>PRN per label</td>
                  <td>Constipation</td>
                  <td>Used as needed</td>
                  <td>Outpatient / OTC</td>
                </tr>
                <tr>
                  <td>Hydroxyzine</td>
                  <td>PRN</td>
                  <td>Anxiety / pruritus (as documented)</td>
                  <td>On med list; current use unclear</td>
                  <td>Primary care / prior provider</td>
                </tr>
                <tr>
                  <td>Bupropion (past)</td>
                  <td>—</td>
                  <td>Depression</td>
                  <td>Past; not currently taking</td>
                  <td>Prior provider</td>
                </tr>
              </tbody>
            </table>
            <h3>Allergies</h3>
            <ul>
              <li>No known medication allergies documented.</li>
            </ul>
          </SectionCard>
        );

      case "neuroHistory":
        return (
          <SectionCard title="Neurology History & Course">
            <h3>Symptom Onset and Evolution</h3>
            <ul>
              <li>
                Around 2018: onset of upper-extremity tremor and subtle gait
                changes.
              </li>
              <li>
                2022: progressive gait disturbance, foot dragging, falls,
                spasticity, positive Babinski/Hoffman; extensive workup for
                autoimmune/infectious/metabolic and structural causes.
              </li>
              <li>
                2023–2024: diagnosis of Parkinson’s disease made clinically
                with marked response to carbidopa-levodopa.
              </li>
              <li>
                2024–2025: persistent motor symptoms plus hypersomnia,
                depression, constipation, sweating, orthostatic dizziness.
              </li>
            </ul>
            <h3>Key Neurologic Exam Features (Historic)</h3>
            <ul>
              <li>Rest/intention tremor in hands.</li>
              <li>Mild cogwheel rigidity in upper extremities.</li>
              <li>Shuffling gait with reduced arm swing, foot drag, instability.</li>
              <li>Upper motor neuron signs (hyperreflexia, Babinski, Hoffman).</li>
              <li>Speech: hypophonia without clear dysarthria.</li>
              <li>Cognition: intact attention, comprehension, and reasoning.</li>
            </ul>
            <h3>Prior Neurology Notes (IU Health)</h3>
            <p>
              Multiple outpatient neurology notes from 2022–2024 document the
              above course, the negative workup, and initiation/titration of
              carbidopa-levodopa with clinical improvement.
            </p>
          </SectionCard>
        );

      case "labs":
        return (
          <SectionCard title="Key Labs & CSF Results">
            <h3>Serum / Blood Work (Dec 2022 and related)</h3>
            <table className="info-table">
              <thead>
                <tr>
                  <th>Test</th>
                  <th>Result</th>
                  <th>Reference</th>
                  <th>Comments</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>ACE (serum)</td>
                  <td>29 U/L</td>
                  <td>20–70 U/L</td>
                  <td>Normal.</td>
                </tr>
                <tr>
                  <td>ANA (titer)</td>
                  <td>1:80</td>
                  <td>≤1:80</td>
                  <td>Borderline / low titer; interpreted as essentially negative.</td>
                </tr>
                <tr>
                  <td>Anti-dsDNA</td>
                  <td>1.0 IU/mL, negative interpretation</td>
                  <td>&lt;10 IU/mL negative</td>
                  <td>No evidence of lupus.</td>
                </tr>
                <tr>
                  <td>Copper (serum)</td>
                  <td>112.7 mcg/dL</td>
                  <td>70–140 mcg/dL</td>
                  <td>Normal; argues against Wilson disease.</td>
                </tr>
                <tr>
                  <td>Creatinine</td>
                  <td>0.75 mg/dL</td>
                  <td>0.80–1.40 mg/dL</td>
                  <td>Normal renal function; eGFR ≥90 mL/min/1.73 m².</td>
                </tr>
                <tr>
                  <td>SSA / SSB (ENA)</td>
                  <td>Negative</td>
                  <td>Negative</td>
                  <td>No evidence of Sjögren.</td>
                </tr>
                <tr>
                  <td>HIV Ag/Ab</td>
                  <td>Non-reactive</td>
                  <td>Non-reactive</td>
                  <td>No HIV infection.</td>
                </tr>
                <tr>
                  <td>Syphilis treponemal total</td>
                  <td>Non-reactive</td>
                  <td>Non-reactive</td>
                  <td>No serologic evidence of syphilis.</td>
                </tr>
                <tr>
                  <td>Vitamin B12</td>
                  <td>546 pg/mL</td>
                  <td>200–1000 pg/mL</td>
                  <td>Normal.</td>
                </tr>
                <tr>
                  <td>Vitamin E (alpha)</td>
                  <td>8.7 mg/L</td>
                  <td>5.5–18.0 mg/L</td>
                  <td>Normal.</td>
                </tr>
              </tbody>
            </table>
            <h3>CSF and Related Studies</h3>
            <ul>
              <li>
                CSF cell counts, protein, and glucose reported within normal
                limits; no evidence of CNS infection or inflammatory
                demyelination.
              </li>
              <li>
                CSF cultures and cytology reported without pathogenic
                organisms or malignant cells.
              </li>
            </ul>
          </SectionCard>
        );

      case "imaging":
        return (
          <SectionCard title="Imaging & Other Testing">
            <h3>Neuroimaging</h3>
            <ul>
              <li>
                MRI Brain (2022): unremarkable; no demyelinating lesions, mass,
                or acute abnormality.
              </li>
              <li>
                MRI Cervical Spine (2022): mild degenerative disc changes only;
                no cord compression or major structural lesion.
              </li>
            </ul>
            <h3>Spine / Musculoskeletal</h3>
            <ul>
              <li>Lumbar spine X-ray (2024): no significant abnormality.</li>
              <li>
                Right hand X-ray (2022): angulated transverse fracture of fifth
                metacarpal neck (healed clinically).
              </li>
            </ul>
            <h3>Cardiopulmonary</h3>
            <ul>
              <li>
                Chest X-ray (2024): normal; no acute cardiopulmonary disease.
              </li>
              <li>
                CT chest angiography with contrast (2024): no pulmonary
                embolism; incidental non-obstructing right renal calculus.
              </li>
              <li>
                Echocardiogram (2019): normal structure and function, LVEF
                approximately 60–65%.
              </li>
              <li>
                Exercise treadmill stress test (2019): no ischemic changes;
                normal hemodynamic response.
              </li>
            </ul>
            <h3>GI / Colorectal</h3>
            <ul>
              <li>
                Colonoscopy (2022): performed for painless rectal bleeding and
                hemorrhoids; documentation indicates no major pathology.
              </li>
            </ul>
          </SectionCard>
        );

      case "social":
        return (
          <SectionCard title="Social, Functional, and Other History">
            <h3>Social History</h3>
            <ul>
              <li>
                Smoking: “4 or fewer cigarettes / &lt;1/4 pack per day in last
                30 days” documented on 05/15/2024.
              </li>
              <li>Alcohol: 0–1 occasions per week.</li>
              <li>
                Recreational drugs: remote methamphetamine and cocaine use;
                past marijuana.
              </li>
              <li>Married; lives with spouse; reports high general stress.</li>
            </ul>
            <h3>Functional Status</h3>
            <ul>
              <li>
                Mobility limited by Parkinson’s and spastic gait; has had
                falls historically.
              </li>
              <li>
                Currently not working; previously employed at KTP transmission
                factory in Kokomo.
              </li>
              <li>
                Able to perform personal care but requires pacing and may need
                support on bad days.
              </li>
            </ul>
            <h3>Advance Care & Preventive</h3>
            <ul>
              <li>No formal advance directive on file in available records.</li>
              <li>Immunizations: COVID-19 series complete; Tdap documented.</li>
            </ul>
          </SectionCard>
        );

      default:
        return null;
    }
  };

  return (
    <div className="app-root">
      <Sidebar selected={selected} setSelected={setSelected} />
      <main className="main-content">{renderContent()}</main>
    </div>
  );
}

export default App;
