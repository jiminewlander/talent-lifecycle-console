/* Synthetic example data. Every person, applicant and organization here is fictional. */
window.TLC_SEED = {
 "settings": {
  "main": {
   "devPct": 0.1
  }
 },
 "roles": {
  "r1": {
   "branch": "rf",
   "example": true,
   "funding": "Core 6.2 growth",
   "grade": "GS-13",
   "needBy": "2027-04-01",
   "skills": [
    {
     "level": 3,
     "name": "Signal processing"
    },
    {
     "level": 2,
     "name": "Machine learning"
    },
    {
     "level": 2,
     "name": "RF & antenna design"
    },
    {
     "level": 2,
     "name": "Modeling & simulation"
    }
   ],
   "status": "open",
   "title": "Research Engineer, Cognitive Radar",
   "why": "Funded signal-processing work exceeds branch capacity by about one FTE."
  },
  "r2": {
   "branch": "aut",
   "example": true,
   "funding": "Sponsor follow-on (proposed)",
   "grade": "GS-14",
   "needBy": "2027-10-01",
   "skills": [
    {
     "level": 3,
     "name": "Autonomy & robotics"
    },
    {
     "level": 3,
     "name": "Embedded software"
    },
    {
     "level": 2,
     "name": "Systems engineering"
    },
    {
     "level": 2,
     "name": "Program management"
    }
   ],
   "status": "planned",
   "title": "Autonomy Software Lead",
   "why": "Needed if the flight test follow-on is funded; leads onboard software team."
  },
  "r3": {
   "branch": "mat",
   "example": true,
   "funding": "Core 6.1",
   "grade": "GS-12",
   "needBy": "2027-02-15",
   "skills": [
    {
     "level": 3,
     "name": "Materials characterization"
    },
    {
     "level": 2,
     "name": "Modeling & simulation"
    },
    {
     "level": 1,
     "name": "Proposal & grant writing"
    }
   ],
   "status": "open",
   "title": "Materials Scientist, High-Temperature Ceramics",
   "why": "Backfill for a planned retirement; knowledge transfer window of six months."
  },
  "r4": {
   "branch": "prop",
   "example": true,
   "funding": "FY28 core growth",
   "grade": "GS-13",
   "needBy": "2028-01-01",
   "skills": [
    {
     "level": 3,
     "name": "Propulsion & combustion"
    },
    {
     "level": 3,
     "name": "Modeling & simulation"
    },
    {
     "level": 2,
     "name": "Test & evaluation"
    }
   ],
   "status": "planned",
   "title": "Combustion Research Scientist",
   "why": "Future need tied to the detonation combustor roadmap."
  }
 },
 "people": {
  "p1": {
   "branch": "rf",
   "devPlan": [],
   "example": true,
   "fte": 1,
   "grade": "GS-13",
   "name": "Dana Okafor",
   "onboard": "2014-06-02",
   "skills": [
    {
     "level": 4,
     "name": "RF & antenna design"
    },
    {
     "level": 3,
     "name": "Signal processing"
    },
    {
     "level": 3,
     "name": "Program management"
    }
   ],
   "supervisor": true,
   "title": "Electronics Engineer"
  },
  "p10": {
   "branch": "prop",
   "devPlan": [],
   "example": true,
   "fte": 1,
   "grade": "GS-12",
   "name": "Grace Whitfield",
   "onboard": "2020-11-16",
   "skills": [
    {
     "level": 3,
     "name": "Modeling & simulation"
    },
    {
     "level": 2,
     "name": "Propulsion & combustion"
    }
   ],
   "title": "Aerospace Engineer"
  },
  "p2": {
   "branch": "rf",
   "devPlan": [
    {
     "due": "2027-05-15",
     "hours": 45,
     "skill": "Signal processing",
     "status": "done",
     "title": "Graduate course: adaptive signal processing",
     "type": "Course"
    },
    {
     "due": "2027-09-30",
     "hours": "",
     "skill": "Signal processing",
     "status": "in-progress",
     "title": "Six-month detail on waveform adaptation testbed",
     "type": "Detail / rotation"
    },
    {
     "due": "2027-12-01",
     "hours": 24,
     "skill": "RF & antenna design",
     "status": "planned",
     "title": "Antenna fundamentals short course",
     "type": "Course"
    }
   ],
   "example": true,
   "fte": 1,
   "grade": "GS-12",
   "name": "Priya Raman",
   "onboard": "2021-08-16",
   "skills": [
    {
     "level": 2,
     "name": "Signal processing"
    },
    {
     "level": 2,
     "name": "Machine learning"
    },
    {
     "level": 3,
     "name": "Modeling & simulation"
    }
   ],
   "targetRoleId": "r1",
   "title": "Electronics Engineer"
  },
  "p3": {
   "branch": "rf",
   "devPlan": [],
   "example": true,
   "fte": 1,
   "grade": "GS-11",
   "name": "Marcus Bell",
   "onboard": "2024-01-08",
   "skills": [
    {
     "level": 3,
     "name": "Embedded software"
    },
    {
     "level": 2,
     "name": "Signal processing"
    },
    {
     "level": 2,
     "name": "Data engineering"
    }
   ],
   "title": "Computer Engineer"
  },
  "p4": {
   "branch": "aut",
   "devPlan": [],
   "example": true,
   "fte": 1,
   "grade": "GS-14",
   "name": "Elena Vasquez",
   "onboard": "2012-03-19",
   "skills": [
    {
     "level": 4,
     "name": "Autonomy & robotics"
    },
    {
     "level": 3,
     "name": "Systems engineering"
    },
    {
     "level": 3,
     "name": "Program management"
    },
    {
     "level": 3,
     "name": "Proposal & grant writing"
    }
   ],
   "supervisor": true,
   "title": "Computer Scientist"
  },
  "p5": {
   "branch": "aut",
   "devPlan": [
    {
     "due": "2027-03-31",
     "hours": "",
     "skill": "Autonomy & robotics",
     "status": "in-progress",
     "title": "Lead the perception software integration sprint",
     "type": "On-the-job project"
    },
    {
     "due": "2027-06-30",
     "hours": 40,
     "skill": "Systems engineering",
     "status": "planned",
     "title": "MBSE / SysML certification",
     "type": "Certification"
    },
    {
     "due": "2027-09-30",
     "hours": 24,
     "skill": "Program management",
     "status": "planned",
     "title": "Mentoring with branch chief on program execution",
     "type": "Mentoring"
    }
   ],
   "example": true,
   "fte": 1,
   "grade": "GS-13",
   "name": "Tom Nakamura",
   "onboard": "2018-09-10",
   "skills": [
    {
     "level": 3,
     "name": "Embedded software"
    },
    {
     "level": 2,
     "name": "Autonomy & robotics"
    },
    {
     "level": 3,
     "name": "Test & evaluation"
    }
   ],
   "targetRoleId": "r2",
   "title": "Computer Engineer"
  },
  "p6": {
   "branch": "aut",
   "devPlan": [],
   "example": true,
   "fte": 0.8,
   "grade": "GS-12",
   "name": "Aisha Grant",
   "onboard": "2022-05-23",
   "skills": [
    {
     "level": 3,
     "name": "Test & evaluation"
    },
    {
     "level": 2,
     "name": "Modeling & simulation"
    }
   ],
   "title": "Aerospace Engineer"
  },
  "p7": {
   "branch": "mat",
   "devPlan": [],
   "example": true,
   "fte": 1,
   "grade": "GS-14",
   "name": "Robert Lindqvist",
   "onboard": "2001-07-09",
   "skills": [
    {
     "level": 4,
     "name": "Materials characterization"
    },
    {
     "level": 3,
     "name": "Proposal & grant writing"
    },
    {
     "level": 3,
     "name": "Program management"
    }
   ],
   "supervisor": true,
   "title": "Materials Engineer"
  },
  "p8": {
   "branch": "mat",
   "devPlan": [
    {
     "due": "2027-01-31",
     "hours": 32,
     "skill": "Materials characterization",
     "status": "done",
     "title": "Electron microscopy operator certification",
     "type": "Certification"
    },
    {
     "due": "2027-06-30",
     "hours": "",
     "skill": "Materials characterization",
     "status": "planned",
     "title": "Pair with senior scientist on UHTC test series",
     "type": "Mentoring"
    }
   ],
   "example": true,
   "fte": 1,
   "grade": "GS-11",
   "name": "Hannah Cho",
   "onboard": "2023-10-02",
   "skills": [
    {
     "level": 2,
     "name": "Materials characterization"
    },
    {
     "level": 2,
     "name": "Modeling & simulation"
    }
   ],
   "targetRoleId": "r3",
   "title": "Materials Research Engineer"
  },
  "p9": {
   "branch": "prop",
   "devPlan": [],
   "example": true,
   "fte": 1,
   "grade": "GS-13",
   "name": "Samuel Ortiz",
   "onboard": "2010-02-01",
   "skills": [
    {
     "level": 4,
     "name": "Propulsion & combustion"
    },
    {
     "level": 3,
     "name": "Test & evaluation"
    },
    {
     "level": 2,
     "name": "Modeling & simulation"
    }
   ],
   "supervisor": true,
   "title": "Mechanical Engineer"
  }
 },
 "candidates": {
  "c1": {
   "appliedDate": "2026-03-14",
   "appliedFor": "Electronics Engineer (RF), GS-12",
   "clearance": "Secret (active)",
   "consent": true,
   "education": "MS Electrical Engineering",
   "example": true,
   "interviewHighlights": [
    "Walked through a clutter-suppression tradeoff clearly",
    "Interested in cognitive radar research",
    "Limited hands-on antenna experience"
   ],
   "name": "Jordan Reyes",
   "outcome": "Qualified, not selected",
   "resume": "Radar Systems Engineer, 2022\u2013present. Developed adaptive filtering and STAP algorithms; built MATLAB scene simulator; trained CNN-based detector on synthetic data.",
   "retainUntil": "2028-03-14",
   "skills": [
    {
     "evidence": "Designed STAP clutter suppression for an airborne radar program",
     "level": 3,
     "name": "Signal processing"
    },
    {
     "evidence": "Trained CNN detector on simulated radar returns",
     "level": 2,
     "name": "Machine learning"
    },
    {
     "evidence": "Built MATLAB radar scene simulator used by three teams",
     "level": 3,
     "name": "Modeling & simulation"
    },
    {
     "evidence": "Coursework only",
     "level": 1,
     "name": "RF & antenna design"
    }
   ],
   "source": "USAJOBS announcement",
   "summary": "Radar signal processing engineer with four years at a defense contractor. Built adaptive clutter-suppression algorithms and some ML-based detection.",
   "transcript": "Q: Describe a hard signal-processing problem you solved.\nA: Our clutter suppression broke down over mixed terrain, so I..."
  },
  "c2": {
   "appliedDate": "2025-11-02",
   "appliedFor": "Computer Scientist (Autonomy), GS-13",
   "clearance": "",
   "consent": true,
   "education": "PhD Robotics",
   "example": true,
   "interviewHighlights": [
    "Strong field-test experience",
    "Declined earlier offer over relocation timing; open to future roles"
   ],
   "name": "Mei Lin Park",
   "outcome": "Declined offer (relocation)",
   "resume": "PhD Robotics. Multi-robot planning, ROS 2, embedded perception, field trials.",
   "retainUntil": "2027-11-02",
   "skills": [
    {
     "evidence": "Dissertation on decentralized multi-robot task allocation",
     "level": 4,
     "name": "Autonomy & robotics"
    },
    {
     "evidence": "Wrote real-time ROS 2 perception nodes on embedded GPUs",
     "level": 3,
     "name": "Embedded software"
    },
    {
     "evidence": "Integrated sensor suite for field trials",
     "level": 2,
     "name": "Systems engineering"
    },
    {
     "evidence": "Led 8-person student team and budget",
     "level": 2,
     "name": "Program management"
    }
   ],
   "source": "Conference",
   "summary": "Robotics researcher focused on multi-robot planning and embedded perception. Led a university field-robotics team.",
   "transcript": "Q: How do you handle comms loss in a team of UAS?\nA: We used a consensus-based auction that degrades gracefully..."
  },
  "c3": {
   "appliedDate": "2026-06-20",
   "appliedFor": "Materials Engineer, GS-11",
   "clearance": "",
   "consent": true,
   "education": "PhD Materials Science",
   "example": true,
   "interviewHighlights": [
    "Deep hands-on characterization experience",
    "Asked about long-term research roadmap"
   ],
   "name": "Devon Mitchell",
   "outcome": "Qualified, not selected",
   "resume": "Postdoc, ceramic matrix composites. SEM, TEM, XRD; oxidation testing; FE thermal modeling.",
   "retainUntil": "2028-06-20",
   "skills": [
    {
     "evidence": "Ran SEM/TEM and XRD for UHTC oxidation studies",
     "level": 4,
     "name": "Materials characterization"
    },
    {
     "evidence": "Basic finite element thermal models",
     "level": 2,
     "name": "Modeling & simulation"
    },
    {
     "evidence": "Co-wrote two funded white papers",
     "level": 2,
     "name": "Proposal & grant writing"
    }
   ],
   "source": "Postdoc program",
   "summary": "Postdoctoral researcher in ceramic matrix composites with strong microscopy background.",
   "transcript": "Q: Tell us about a test that failed.\nA: Our first oxidation run cracked the coupons because..."
  },
  "c4": {
   "appliedDate": "2025-04-10",
   "appliedFor": "Mechanical Engineer, GS-12",
   "clearance": "Secret (active)",
   "consent": true,
   "education": "MS Aerospace Engineering",
   "example": true,
   "interviewHighlights": [
    "Clear explanation of combustion instability",
    "Interested in detonation research"
   ],
   "name": "Alex Romero",
   "outcome": "Qualified, not selected",
   "resume": "Combustion test engineer; rig testing, CFD validation, test planning.",
   "retainUntil": "2027-04-10",
   "skills": [
    {
     "evidence": "Ran combustor rig tests and analyzed instability data",
     "level": 3,
     "name": "Propulsion & combustion"
    },
    {
     "evidence": "CFD validation of combustor flows",
     "level": 3,
     "name": "Modeling & simulation"
    },
    {
     "evidence": "Wrote test plans and instrumentation layouts",
     "level": 3,
     "name": "Test & evaluation"
    }
   ],
   "source": "USAJOBS announcement",
   "summary": "Combustion test engineer with CFD background from a propulsion test facility.",
   "transcript": "Q: How would you validate a CFD model of a combustor?\nA: Start with cold-flow PIV comparisons..."
  },
  "c5": {
   "appliedDate": "2026-03-14",
   "appliedFor": "Electronics Engineer (RF), GS-12",
   "clearance": "",
   "consent": false,
   "education": "BS Electrical Engineering",
   "example": true,
   "interviewHighlights": [],
   "name": "Sam Achebe",
   "outcome": "Qualified, not selected",
   "resume": "BSEE. Phased-array capstone; DSP lab.",
   "retainUntil": "2028-03-14",
   "skills": [
    {
     "evidence": "Capstone phased-array prototype",
     "level": 2,
     "name": "RF & antenna design"
    },
    {
     "evidence": "DSP coursework and lab",
     "level": 2,
     "name": "Signal processing"
    }
   ],
   "source": "University career fair",
   "summary": "Recent graduate with antenna design capstone.",
   "transcript": ""
  },
  "c6": {
   "appliedDate": "2024-05-01",
   "appliedFor": "Computer Engineer, GS-11",
   "clearance": "",
   "consent": true,
   "education": "BS Computer Engineering",
   "example": true,
   "interviewHighlights": [],
   "name": "Riley Thompson",
   "outcome": "Qualified, not selected",
   "resume": "Embedded/FPGA intern; VHDL filters.",
   "retainUntil": "2026-05-01",
   "skills": [
    {
     "evidence": "FPGA firmware for sensor interface",
     "level": 3,
     "name": "Embedded software"
    },
    {
     "evidence": "Implemented FIR filters in VHDL",
     "level": 2,
     "name": "Signal processing"
    }
   ],
   "source": "Internship / Pathways",
   "summary": "Embedded software intern with FPGA experience.",
   "transcript": ""
  }
 },
 "workload": {
  "w1": {
   "branch": "rf",
   "example": true,
   "fte": 2.5,
   "funding": "Core 6.2",
   "project": "Cognitive radar waveform adaptation",
   "skill": "Signal processing",
   "status": "funded",
   "through": "FY28 Q2"
  },
  "w10": {
   "branch": "prop",
   "example": true,
   "fte": 1,
   "funding": "SBIR partner",
   "project": "Combustor CFD validation",
   "skill": "Modeling & simulation",
   "status": "proposed",
   "through": "FY28 Q2"
  },
  "w2": {
   "branch": "rf",
   "example": true,
   "fte": 1.5,
   "funding": "External sponsor",
   "project": "Conformal phased-array aperture",
   "skill": "RF & antenna design",
   "status": "funded",
   "through": "FY27 Q4"
  },
  "w3": {
   "branch": "rf",
   "example": true,
   "fte": 1.5,
   "funding": "BAA proposal",
   "project": "ML-based emitter classification",
   "skill": "Machine learning",
   "status": "proposed",
   "through": "FY29 Q1"
  },
  "w4": {
   "branch": "aut",
   "example": true,
   "fte": 2,
   "funding": "Core 6.2",
   "project": "Multi-agent UAS teaming",
   "skill": "Autonomy & robotics",
   "status": "funded",
   "through": "FY28 Q4"
  },
  "w5": {
   "branch": "aut",
   "example": true,
   "fte": 1,
   "funding": "External sponsor",
   "project": "Onboard perception software",
   "skill": "Embedded software",
   "status": "funded",
   "through": "FY27 Q3"
  },
  "w6": {
   "branch": "aut",
   "example": true,
   "fte": 1,
   "funding": "Sponsor follow-on",
   "project": "Autonomy flight test campaign",
   "skill": "Test & evaluation",
   "status": "proposed",
   "through": "FY28 Q3"
  },
  "w7": {
   "branch": "mat",
   "example": true,
   "fte": 2,
   "funding": "Core 6.1",
   "project": "Ultra-high-temperature ceramics",
   "skill": "Materials characterization",
   "status": "funded",
   "through": "FY29 Q4"
  },
  "w8": {
   "branch": "mat",
   "example": true,
   "fte": 0.5,
   "funding": "Core 6.2",
   "project": "Composite damage modeling",
   "skill": "Modeling & simulation",
   "status": "funded",
   "through": "FY27 Q4"
  },
  "w9": {
   "branch": "prop",
   "example": true,
   "fte": 2,
   "funding": "Core 6.2",
   "project": "Rotating detonation combustor",
   "skill": "Propulsion & combustion",
   "status": "funded",
   "through": "FY28 Q4"
  }
 },
 "invites": {
  "i1": {
   "candidateId": "c1",
   "created": "2026-11-28T15:00:00Z",
   "example": true,
   "roleId": "r1",
   "score": 88,
   "status": "supervisor-notified"
  },
  "i2": {
   "candidateId": "c3",
   "created": "2026-11-20T15:00:00Z",
   "example": true,
   "roleId": "r3",
   "score": 100,
   "status": "invited-to-apply"
  }
 }
};
