export function validateStudent(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Student name is required.';
  else if (values.name.trim().length < 2) errors.name = 'Name must contain at least 2 characters.';

  const email = values.email.trim();
  if (!email) errors.email = 'Email address is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';

  const phone = values.phone.trim();
  if (!phone) errors.phone = 'Phone number is required.';
  else if (!/^[+]?[\d\s()-]{8,18}$/.test(phone)) errors.phone = 'Enter a valid phone number.';

  if (!values.course) errors.course = 'Please select a course.';
  return errors;
}