import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function CourseDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const course = state?.course;

  return (
    <main className="registration-page registration-page--details">
      <section className="confirmation-card" aria-labelledby="confirmation-title">
        <div className="confirmation-icon" aria-hidden="true">✓</div>
        <p className="registration-eyebrow">Registration complete</p>
        <h1 id="confirmation-title">Course registered successfully!</h1>

        {course ? (
          <dl className="course-summary">
            <div className="course-summary__row">
              <dt>Course name</dt>
              <dd>{course.name}</dd>
            </div>
            <div className="course-summary__row">
              <dt>Teacher name</dt>
              <dd>{course.teacher}</dd>
            </div>
            <div className="course-summary__row">
              <dt>Number of credits</dt>
              <dd>{course.credits}</dd>
            </div>
          </dl>
        ) : (
          <p className="registration-intro">
            No course details were provided. Start a new registration to enter your information.
          </p>
        )}

        <button className="form-submit" type="button" onClick={() => navigate('/')}>
          Register Another Course
        </button>
      </section>
    </main>
  );
}

export default CourseDetails;
