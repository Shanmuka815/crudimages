const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  college: { type: String, required: true },
  phone: { type: String, required: true },
  image: { type: String }
});

module.exports = mongoose.model('students', StudentSchema);
