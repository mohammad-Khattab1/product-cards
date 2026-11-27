import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const initialValues = {
  name: '',
  teacher: '',
  credits: '',
};

function CourseForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {
      name: values.name.trim() ? '' : 'Course name is required.',
      teacher: values.teacher.trim() ? '' : 'Teacher name is required.',
      credits: values.credits.trim() ? '' : 'Number of credits is required.',
    };
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) return;

    const course = {
      name: values.name.trim(),
      teacher: values.teacher.trim(),
      credits: Number(values.credits),
    };

    navigate('/course-details', { state: { course } });
  }

  return (
    <main className="registration-page">
      <header className="registration-header">
        <p className="registration-eyebrow">University course portal</p>
        <h1>Course Registration</h1>
        <p className="registration-intro">
          Enter your course information to complete your registration.
        </p>
      </header>

      <form className="course-form" onSubmit={handleSubmit} noValidate>
        <div className={`form-field ${errors.name ? 'form-field--invalid' : ''}`}>
          <label htmlFor="course-name">Course name</label>
          <input
            id="course-name"
            className="course-input"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            placeholder="e.g. React Development"
            autoComplete="off"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'course-name-error' : undefined}
          />
          {errors.name && <p className="field-error" id="course-name-error">{errors.name}</p>}
        </div>

        <div className={`form-field ${errors.teacher ? 'form-field--invalid' : ''}`}>
          <label htmlFor="teacher-name">Teacher name</label>
          <input
            id="teacher-name"
            className="course-input"
            name="teacher"
            type="text"
            value={values.teacher}
            onChange={handleChange}
            placeholder="e.g. Ali Ibrahim"
            autoComplete="name"
            aria-invalid={Boolean(errors.teacher)}
            aria-describedby={errors.teacher ? 'teacher-name-error' : undefined}
          />
          {errors.teacher && <p className="field-error" id="teacher-name-error">{errors.teacher}</p>}
        </div>

        <div className={`form-field ${errors.credits ? 'form-field--invalid' : ''}`}>
          <label htmlFor="course-credits">Number of credits</label>
          <input
            id="course-credits"
            className="course-input"
            name="credits"
            type="number"
            value={values.credits}
            onChange={handleChange}
            placeholder="e.g. 3"
            aria-invalid={Boolean(errors.credits)}
            aria-describedby={errors.credits ? 'course-credits-error' : undefined}
          />
          {errors.credits && <p className="field-error" id="course-credits-error">{errors.credits}</p>}
        </div>

        <button className="form-submit" type="submit">Register Course</button>
      </form>
    </main>
  );
}

export default CourseForm;
