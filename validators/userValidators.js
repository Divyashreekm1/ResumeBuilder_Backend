const Joi = require('joi');

const nameRegex = /^[A-Za-z ]+$/;
const noDigitsRegex = /^[^0-9]+$/;
const phoneRegex = /^\d{10}$/;
const pincodeRegex = /^\d{4,10}$/; // allow common postal code lengths

const educationSchema = Joi.object({
  schoolName: Joi.string().required(),
  fieldOfStudy: Joi.string().required(),
  date: Joi.string().required()
});

const certificateSchema = Joi.object({
  name: Joi.string().required(),
  issuingBody: Joi.string().required(),
  date: Joi.string().required()
});

const projectSchema = Joi.object({
  name: Joi.string().required(),
  link: Joi.string().uri().required(),
  description: Joi.string().required()
});

const locationSchema = Joi.object({
  houseNumber: Joi.string().required(),
  area: Joi.string().required(),
  city: Joi.string().required(),
  country: Joi.string().required(),
  pincode: Joi.string().pattern(pincodeRegex).required()
});

const baseSchema = Joi.object({
  fullname: Joi.string().pattern(nameRegex).required().messages({
    'string.pattern.base': 'Fullname must contain only letters and spaces (no numbers or special characters).'
  }),
  location: locationSchema.required(),
  email: Joi.string().email().required(),
  phoneNumber: Joi.string().pattern(phoneRegex).required().messages({
    'string.pattern.base': 'Phone number must be exactly 10 digits.'
  }),
  githubLink: Joi.string().uri().required(),
  linkedinLink: Joi.string().uri().required(),
  professionalSummary: Joi.string().allow('', null),
  education: Joi.array().items(educationSchema).min(0),
  skills: Joi.array().items(Joi.string().pattern(noDigitsRegex).messages({
    'string.pattern.base': 'Skill items must not include numbers.'
  })).min(0),
  certificates: Joi.array().items(certificateSchema).min(0),
  projects: Joi.array().items(projectSchema).min(0)
});

function validate(schema, data) {
  const { error, value } = schema.validate(data, { abortEarly: false, allowUnknown: false });
  if (error) {
    const details = error.details.map(d => d.message);
    const err = new Error(details.join('; '));
    err.status = 400;
    throw err;
  }
  return value;
}

exports.validateUserCreate = (req, res, next) => {
  try {
    req.body = validate(baseSchema.required(), req.body);
    next();
  } catch (err) {
    next(err);
  }
};

// For update allow partials but keep same field constraints if present
exports.validateUserUpdate = (req, res, next) => {
  try {
    const partial = baseSchema.fork(Object.keys(baseSchema.describe().keys), (s) => s.optional());
    req.body = validate(partial, req.body);
    next();
  } catch (err) {
    next(err);
  }
};
