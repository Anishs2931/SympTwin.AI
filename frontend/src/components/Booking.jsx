import { useState } from 'react'
import './Booking.css'

const INITIAL = {
  patientName: '',
  patientEmail: '',
  patientPhone: '',
  visitType: '',
  appointmentDate: '',
  appointmentTime: '',
  doctorSpecialty: '',
  additionalNotes: '',
}

export default function Booking() {
  const [form, setForm] = useState(INITIAL)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const errs = {}
    const required = ['patientName', 'patientEmail', 'patientPhone', 'visitType', 'appointmentDate', 'appointmentTime', 'doctorSpecialty']
    required.forEach((f) => {
      if (!form[f].trim()) errs[f] = 'Required'
    })
    if (form.patientEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.patientEmail)) {
      errs.patientEmail = 'Invalid email'
    }
    if (form.patientPhone && form.patientPhone.replace(/\D/g, '').length < 10) {
      errs.patientPhone = 'Min 10 digits'
    }
    return errs
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    console.log('Booking submitted:', form)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setForm(INITIAL)
    }, 5000)
  }

  return (
    <section id="booking">
      <div className="container">
        <p className="section-label">Schedule</p>
        <h2>Doctor Appointment Booking</h2>
        <div className="divider" />

        {submitted ? (
          <div className="booking__confirmation">
            <p className="mono">✓ APPOINTMENT REQUEST SUBMITTED</p>
            <p>A confirmation has been sent to your email. A doctor will contact you shortly.</p>
          </div>
        ) : (
          <form className="booking__form" onSubmit={submit} noValidate>
            <div className="grid-2">
              <Field label="Full Name *" name="patientName" value={form.patientName} onChange={handle} error={errors.patientName} />
              <Field label="Email *" name="patientEmail" type="email" value={form.patientEmail} onChange={handle} error={errors.patientEmail} />
              <Field label="Phone *" name="patientPhone" type="tel" value={form.patientPhone} onChange={handle} error={errors.patientPhone} />
              <div className="form-group">
                <label>Visit Type *</label>
                <select name="visitType" value={form.visitType} onChange={handle}>
                  <option value="">— Select —</option>
                  <option value="online">Online Consultation</option>
                  <option value="hospital">Hospital Visit</option>
                </select>
                {errors.visitType && <span className="field-error">{errors.visitType}</span>}
              </div>
              <Field label="Preferred Date *" name="appointmentDate" type="date" value={form.appointmentDate} onChange={handle} error={errors.appointmentDate} />
              <Field label="Preferred Time *" name="appointmentTime" type="time" value={form.appointmentTime} onChange={handle} error={errors.appointmentTime} />
            </div>

            <div className="form-group" style={{ marginTop: '0.25rem' }}>
              <label>Doctor Specialty *</label>
              <select name="doctorSpecialty" value={form.doctorSpecialty} onChange={handle}>
                <option value="">— Select —</option>
                <option value="general">General Practitioner</option>
                <option value="cardio">Cardiologist</option>
                <option value="gastro">Gastroenterologist</option>
                <option value="neuro">Neurologist</option>
                <option value="pulmo">Pulmonologist</option>
                <option value="ent">ENT Specialist</option>
              </select>
              {errors.doctorSpecialty && <span className="field-error">{errors.doctorSpecialty}</span>}
            </div>

            <div className="form-group">
              <label>Additional Notes</label>
              <textarea name="additionalNotes" rows="3" value={form.additionalNotes} onChange={handle} placeholder="Any additional information for the doctor..." />
            </div>

            <button type="submit" className="btn btn--filled btn--block">
              Book Appointment
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', value, onChange, error }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input type={type} name={name} value={value} onChange={onChange} />
      {error && <span className="field-error">{error}</span>}
    </div>
  )
}
