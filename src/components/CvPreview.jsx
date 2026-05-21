import React from "react";

function CvPreview({ cvRef, dataFromForm }) {
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("uk-UA", { year: "numeric", month: "long" });
  };

  const hasContacts =
    dataFromForm.tel?.trim() ||
    dataFromForm.email?.trim() ||
    dataFromForm.location?.trim();

  const hasHeader =
    dataFromForm.username?.trim() ||
    dataFromForm.position?.trim() ||
    hasContacts;

  const hasAboutMe = dataFromForm["about-me"]?.trim();

  const hasEducation =
    dataFromForm.uni?.trim() ||
    dataFromForm.major?.trim() ||
    dataFromForm["uni-description"]?.trim();

  const hasWorkExperience =
    dataFromForm.company?.trim() ||
    dataFromForm["work-position"]?.trim() ||
    dataFromForm["work-description"]?.trim();

  const hasSkills = dataFromForm.skills?.trim();

  return (
    <section className="cv" ref={cvRef}>
      {hasHeader && (
        <div className="cv__header">
          {dataFromForm.username?.trim() && (
            <h2 className="cv__name">{dataFromForm.username}</h2>
          )}
          {dataFromForm.position?.trim() && (
            <h3 className="cv__position">{dataFromForm.position}</h3>
          )}

          {hasContacts && (
            <>
              <address className="cv__contacts">
                {dataFromForm.tel?.trim() && (
                  <p className="cv__contact-item">
                    <a href={`tel:${dataFromForm.tel}`} className="cv__link">
                      {dataFromForm.tel}
                    </a>
                  </p>
                )}
                {dataFromForm.email?.trim() && (
                  <p className="cv__contact-item">
                    <a
                      href={`mailto:${dataFromForm.email}`}
                      className="cv__link"
                    >
                      {dataFromForm.email}
                    </a>
                  </p>
                )}
                {dataFromForm.location?.trim() && (
                  <p className="cv__contact-item">
                    <span className="cv__address-text">
                      {dataFromForm.location}
                    </span>
                  </p>
                )}
              </address>
              <hr className="cv__divider" />
            </>
          )}
        </div>
      )}

      {hasAboutMe && (
        <section className="cv__section">
          <h4 className="cv__section-title">About me</h4>
          <p className="cv__text">{dataFromForm["about-me"]}</p>
          <hr className="cv__divider" />
        </section>
      )}
      {hasEducation && (
        <section className="cv__section">
          <h4 className="cv__section-title">Education</h4>
          <div className="cv__item">
            <p className="cv__item-header">
              {dataFromForm.uni?.trim() && (
                <strong className="cv__item-name">{dataFromForm.uni}</strong>
              )}
              {(dataFromForm["date-of-start-uni"] ||
                dataFromForm["date-of-end-uni"]) && (
                <>
                  {" "}
                  |{" "}
                  <time className="cv__item-date">
                    {formatDate(dataFromForm["date-of-start-uni"])} —{" "}
                    {formatDate(dataFromForm["date-of-end-uni"]) || "Present"}
                  </time>
                </>
              )}
            </p>
            {dataFromForm.major?.trim() && (
              <p className="cv__item-role">{dataFromForm.major}</p>
            )}
            {dataFromForm["uni-description"]?.trim() && (
              <p className="cv__text">{dataFromForm["uni-description"]}</p>
            )}
          </div>
          <hr className="cv__divider" />
        </section>
      )}

      {hasWorkExperience && (
        <section className="cv__section">
          <h4 className="cv__section-title">Work experience</h4>
          <div className="cv__item">
            <p className="cv__item-header">
              {dataFromForm.company?.trim() && (
                <strong className="cv__item-name">
                  {dataFromForm.company}
                </strong>
              )}
              {(dataFromForm["date-of-start-work"] ||
                dataFromForm["date-of-end-work"]) && (
                <>
                  {" "}
                  |{" "}
                  <time className="cv__item-date">
                    {formatDate(dataFromForm["date-of-start-work"])} —{" "}
                    {formatDate(dataFromForm["date-of-end-work"]) || "Present"}
                  </time>
                </>
              )}
            </p>
            {dataFromForm["work-position"]?.trim() && (
              <p className="cv__item-role">{dataFromForm["work-position"]}</p>
            )}
            {dataFromForm["work-description"]?.trim() && (
              <p className="cv__text">{dataFromForm["work-description"]}</p>
            )}
          </div>
          <hr className="cv__divider" />
        </section>
      )}

      {hasSkills && (
        <section className="cv__section">
          <h4 className="cv__section-title">Skills</h4>
          <ul className="cv__skills-list">
            {dataFromForm.skills
              .split(",")
              .map((skill) => skill.trim())
              .filter((skill) => skill !== "")
              .map((skill, index) => (
                <li key={index} className="cv__skills-item">
                  {skill}
                </li>
              ))}
          </ul>
        </section>
      )}
    </section>
  );
}

export default CvPreview;
