import { useState } from 'react';
import { Form, Input, Select } from 'formfusion';

const COURSES = [
    { value: 'cs101', label: 'CS101: Intro to programming' },
    { value: 'ma201', label: 'MA201: Linear algebra' },
    { value: 'de110', label: 'DE110: Design fundamentals' },
    { value: 'ec150', label: 'EC150: Microeconomics' }
];
const TERMS = [
    { value: 'fall', label: 'Fall 2026' },
    { value: 'spring', label: 'Spring 2027' }
];

const CourseEnrollmentForm = () => {
    const [count, setCount] = useState(0);

    return (
        <Form
            onSubmit={(values) => setCount(values.courses.length)}
            validateOnBlur
            className="form">
            <Input
                id="course-student-id"
                name="studentId"
                pattern="S\d{7}"
                mask="S#######"
                label="Student ID"
                placeholder="S1234567"
                required
                validation={{
                    patternMismatch: 'Student IDs look like S1234567'
                }}
            />
            <Input
                id="course-email"
                name="email"
                type="email"
                label="University email"
                required
            />
            <Select
                id="course-term"
                name="term"
                label="Term"
                options={TERMS}
                required
            />
            <Select
                id="course-courses"
                name="courses"
                label="Courses"
                options={COURSES}
                multiple
                required
                validation="Choose at least one course"
            />
            <div className="success" role="status">
                {count > 0 && (
                    <>
                        Enrolled in {count} course{count === 1 ? '' : 's'}.
                    </>
                )}
            </div>
            <button type="submit">Enroll</button>
        </Form>
    );
};

export default CourseEnrollmentForm;
