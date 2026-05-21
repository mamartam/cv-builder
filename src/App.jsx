import React, { useRef, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import CvPreview from "./components/CvPreview";
import Header from "./components/Header";

function App() {
  const [dataFromForm, setDataFromForm] = useState(null);
  const cvRef = useRef(null);

  const handleDownloadPdf = async () => {
    const element = cvRef.current;
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);

    const fileName = dataFromForm?.username
      ? `CV_${dataFromForm.username.replace(/\s+/g, "_")}.pdf`
      : "cv.pdf";

    pdf.save(fileName);
  };

  function handleSubmit(formData) {
    const data = Object.fromEntries(formData);
    setDataFromForm(data);
  }

  return (
    <>
      <Header />
      <main className="main">
        {dataFromForm !== null && (
          <div style={{ textAlign: "center", margin: "20px" }}>
            <button onClick={handleDownloadPdf} className="download-btn">
              Завантажити PDF
            </button>
          </div>
        )}

        <section className="cv-editor">
          <form action={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username">Enter full name:</label>
              <input type="text" id="username" name="username" />
            </div>

            <div className="form-group">
              <label htmlFor="position">Enter name of position:</label>
              <input type="text" id="position" name="position" />
            </div>

            <fieldset>
              <legend>Contacts</legend>
              <div className="form-group">
                <label htmlFor="tel">Enter number:</label>
                <input type="tel" id="tel" name="tel" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Enter email:</label>
                <input type="email" id="email" name="email" />
              </div>
              <div className="form-group">
                <label htmlFor="location">Enter location:</label>
                <input type="text" id="location" name="location" />
              </div>
            </fieldset>

            <fieldset>
              <legend>About me Section</legend>
              <div className="form-group">
                <label htmlFor="about-me">
                  Brief description about yourself:
                </label>
                <textarea id="about-me" name="about-me"></textarea>
              </div>
            </fieldset>

            <fieldset>
              <legend>Education Section</legend>
              <div className="form-group">
                <label htmlFor="uni">Enter name of the university:</label>
                <input type="text" id="uni" name="uni" />
              </div>
              <div className="form-group">
                <label htmlFor="date-of-start-uni">Enter date of start:</label>
                <input
                  type="date"
                  id="date-of-start-uni"
                  name="date-of-start-uni"
                />
              </div>
              <div className="form-group">
                <label htmlFor="date-of-end-uni">Enter date of end:</label>
                <input
                  type="date"
                  id="date-of-end-uni"
                  name="date-of-end-uni"
                />
              </div>
              <div className="form-group">
                <label htmlFor="major">Enter your major:</label>
                <input type="text" id="major" name="major" />
              </div>
              <div className="form-group">
                <label htmlFor="uni-description">Description:</label>
                <textarea
                  id="uni-description"
                  name="uni-description"
                ></textarea>
              </div>
            </fieldset>

            <fieldset>
              <legend>Work Experience Section</legend>
              <div className="form-group">
                <label htmlFor="company">Enter name of the company:</label>
                <input type="text" id="company" name="company" />
              </div>
              <div className="form-group">
                <label htmlFor="date-of-start-work">Enter date of start:</label>
                <input
                  type="date"
                  id="date-of-start-work"
                  name="date-of-start-work"
                />
              </div>
              <div className="form-group">
                <label htmlFor="date-of-end-work">Enter date of end:</label>
                <input
                  type="date"
                  id="date-of-end-work"
                  name="date-of-end-work"
                />
              </div>
              <div className="form-group">
                <label htmlFor="work-position">Enter your position:</label>
                <input type="text" id="work-position" name="work-position" />
              </div>
              <div className="form-group">
                <label htmlFor="work-description">Description:</label>
                <textarea
                  id="work-description"
                  name="work-description"
                ></textarea>
              </div>
            </fieldset>

            <fieldset>
              <legend>Skills Section</legend>
              <div className="form-group">
                <label htmlFor="skills">Enter your skills:</label>
                <textarea
                  id="skills"
                  name="skills"
                  placeholder="React, TypeScript, SCSS (через кому)"
                ></textarea>
              </div>
            </fieldset>

            <button type="submit" className="submit-btn">
              Generate Preview
            </button>
          </form>
        </section>

        {dataFromForm !== null && (
          <CvPreview cvRef={cvRef} dataFromForm={dataFromForm} />
        )}
      </main>
    </>
  );
}

export default App;
