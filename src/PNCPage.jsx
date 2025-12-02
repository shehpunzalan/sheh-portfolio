import React, { useState } from 'react';

// Sample school work data (you can expand this further or fetch from a backend)
const schoolWorks = {
  prelims: [
    { title: "Prelim Lab Activity 1", image: "/assets/prelims/Prelim Lab Activity 1.jpg", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Prelim Lab Activity 2", image: "/assets/prelims/Prelim Lab Activity 2.jpg", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Prelim Lab Activity 3", image: "/assets/prelims/Prelim Lab Activity 3.jpg", link: "https://drive.google.com/drive/folders/16lB19qIwc5ciuTdZMQLd__9lDkL1gtWm?usp=drive_link" },
    { title: "Prelim Quiz 1", image: "/assets/prelims/Prelim Quiz 1.jpg", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Prelim Quiz 2", image: "/assets/prelims/Prelim Quiz 2.jpg", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Prelim Lab Exam", image: "/assets/prelims/Prelim Lab Exam.jpg", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Prelim Exam", image: "/assets/prelims/Prelim Exam.jpg", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
  ],
  midterms: [
    { title: "Midterm Practice 1", image: "/assets/midterms/Midterm Practice 1.png", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Midterm Lab Activity 1", image: "/assets/midterms/Midterm Lab Activity 1.png", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Midterm Lab Activity 1 Output", image: "/assets/midterms/Midterm Lab Activity 1 - code.jpg", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Midterm Lab Activity 2", image: "/assets/midterms/Midterm Lab Activity 2.png", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Midterm Lab Activity 2 Output", image: "/assets/midterms/Midterm Lab Activity 2 - code.jpg", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Midterm Lab Activity 3", image: "/assets/midterms/Midterm Lab Activity 3.png", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Midterm Lab Activity 3 Output", image: "/assets/midterms/Midterm Lab Activity 3 - code.jpg", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Midterm Quiz 1", image: "/assets/midterms/Midterm Practice 2.png", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Midterm Lab Exam", image: "/assets/midterms/Midterm Practice 3.png", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Midterm Lab Exam Output", image: "/assets/midterms/Midterm Lab Exam - code.jpg", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Midterm Exam", image: "/assets/midterms/Midterm Exam.jpg", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" }, 
  ],
  finals: [
    { title: "Finals  Lab Activity 1", image: "/assets/finals/Finals Activity 1.png", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Finals Lab Activity 1 Output", image: "/assets/finals/Finals Activity 2.png", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Finals Lab Activity 2", image: "/assets/finals/Finals Activity 3.png", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
    { title: "Finals Lab Activity 2 Output", image: "/assets/finals/Finals Assignment 1.png", link: "https://drive.google.com/drive/folders/1auD1jxkWeEMdjZP6SyTUcgUDiEI7WiGZ?usp=drive_link" },
  ]
};

function PnCPage() {
  // State for the active term (Prelims, Midterms, Finals)
  const [activeTerm, setActiveTerm] = useState('prelims');

  // Function to change the active term when a tab is clicked
  const handleTabClick = (term) => {
    setActiveTerm(term);
  };

  // Function to render the school works based on the active term
  const renderSchoolWorks = () => {
    const works = schoolWorks[activeTerm];
    return works.map((work, index) => (
      <div key={index} className="schoolwork p-4 border rounded-lg bg-white dark:bg-slate-800 shadow">
        <a href={work.link} target="_blank" rel="noreferrer">
          <div className="schoolwork--output">
            <img src={work.image} alt={work.title} className="w-full h-full object-cover rounded-lg" />
          </div>
          <h2 className="schoolwork--title mt-3 text-lg font-semibold">{work.title}</h2>
        </a>
      </div>
    ));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold">PnC — School Portfolio</h1>
        <p className="mt-4 text-slate-700 dark:text-slate-300">This page is reserved for my class portfolio. Select the term (Prelims, Midterms, Finals) to see my school works.</p>

        {/* Tabs for Prelims, Midterms, and Finals */}
        <div className="mt-8 space-y-6">
          <div className="flex gap-6">
            <button
              onClick={() => handleTabClick('prelims')}
              className={`px-4 py-2 rounded-md ${activeTerm === 'prelims' ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white'}`}
            >
              Prelims
            </button>
            <button
              onClick={() => handleTabClick('midterms')}
              className={`px-4 py-2 rounded-md ${activeTerm === 'midterms' ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white'}`}
            >
              Midterms
            </button>
            <button
              onClick={() => handleTabClick('finals')}
              className={`px-4 py-2 rounded-md ${activeTerm === 'finals' ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white'}`}
            >
              Finals
            </button>
          </div>

          {/* Display school works for the selected term */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {renderSchoolWorks()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PnCPage;
