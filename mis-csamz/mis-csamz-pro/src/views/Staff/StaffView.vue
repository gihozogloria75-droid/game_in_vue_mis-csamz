
        <template>
        <div class="page-bg">
  <div class="teacher-page">

    <!-- HEADER -->
    <div class="header">
      <h2  class="section-title">Staff Registration</h2>
      <p>MIS-COLLEGIO SANTO ANTONIO MARIA ZACCARIA</p>
    </div>

    <!-- FORM CARD -->
    <div class="form-card">

      <!-- PERSONAL INFORMATION -->
      <div class="section">
        <h3 class="section-title">Personal Information</h3>

        <div class="form-group">
          <label>First Name</label>
          <input type="text" v-model="form.fname" class="form-control" placeholder="Enter first name" />
        </div>

        <div class="form-group">
          <label>Middle Name</label>
          <input type="text" v-model="form.mname" class="form-control" placeholder="Enter middle name" />
        </div>

        <div class="form-group">
          <label>Last Name</label>
          <input type="text" v-model="form.lname" class="form-control" placeholder="Enter last name" />
        </div>

        <div class="form-group">
          <label>Gender</label>
          <select v-model="form.gender" class="form-select">
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      <!-- CONTACT INFORMATION -->
      <div class="section">
        <h3  class="section-title">Contact Information</h3>

        <div class="form-group">
          <label>Email</label>
          <input type="email" v-model="form.email" class="form-control" placeholder="enter email"/>
        </div>

        <div class="form-group">
          <label>Phone Number</label>
          <input type="text" v-model="form.phone" placeholder="250 7XX XXX XXX" class="form-control" />
        </div>
      </div>

      <!-- ACCOUNT SECURITY -->
      <div class="section">
        <h3  class="section-title">Account Security</h3>

        <div class="form-group">
          <label>Password</label>
          <input type="password" v-model="form.password" class="form-control" placeholder="enter password"/>
        </div>

        <div class="col-md-4 mb-3" >
          <label>Confirm Password</label>
          <input type="password" v-model="form.confirmPassword" class="form-control" placeholder="Re-enet password"/>
        </div>
      </div>

      <!-- JOB INFORMATION -->
      <div class="section">
        <h3 class="section-title">Job Information</h3>

        <div class="form-group">
          <label>Job Title</label>
          <select v-model="form.jobTitle" class="form-select">
            <option disabled value="">Select job title</option>

            <optgroup
              v-for="group in jobGroups"
              :key="group.label"
              :label="group.label"
            >
              <option
                v-for="job in group.roles"
                :key="job"
                :value="job"
              >
                {{ job }}
              </option>
            </optgroup>
          </select>
        </div>
      </div>

      <!-- SUBMIT -->
      <div class="text-end mt-4">
        <button class="btn btn-primary px-4">Registration Staff</button>
      </div>

    </div>
  </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  fname: '',
  mname: '',
  lname: '',
  gender: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  jobTitle: ''
})

const jobGroups = [
  {
    label: 'Teaching Staff',
    roles: ['Technician Teacher', 'General Teacher']
  },
  {
    label: 'Administrative Staff',
    roles: ['Head Teacher (HT)', 'Deputy Head Teacher', 'Head of Discipline']
  },
  {
    label: 'Support Staff',
    roles: ['IT Technician', 'Librarian']
  }
]
</script>

<style scoped>
/* PAGE BACKGROUND */
.teacher-page {
  max-width: 900px;
  margin: auto;
  padding: 30px 20px;
 
  min-height: 100vh;
  border-radius: 10px;
}

/* HEADER */
.header {
  text-align: center;
  margin-bottom: 25px;
  color: darkorange;
}

.header h2 {
  font-size: 28px;
  margin-bottom: 5px;
}

.header p {
  font-size: 14px;
  opacity: 0.9;
}

/* FORM CARD */
.form-card {

  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
}

/* SECTIONS */
.section {
  margin-bottom: 25px;
}

/* SECTION TITLE */
.section h3 {
  color: rgb(red, green, blue);
  margin-bottom: 12px;
  font-size: 16px;
}

/* FORM GROUP */
.form-group {
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
}

/* LABEL */
.form-group label {
  margin-bottom: 6px;
  font-weight: 600;
  color: pink;
}

/* INPUTS + SELECT */
input,
select {
  padding: 12px;
  border-radius: 8px;
  border: 1px solid black;
  font-size: 14px;
  transition: 0.3s;
  background: darkgreen;
}

/* FOCUS EFFECT */
input:focus,
select:focus {
  border-color: greenyellow;
  background: darkblue;
  box-shadow: 0 0 8px rgba(yellow, blue , green);
  outline: none;
}

/* BUTTON */
.btn {
  width: 100%;
  background: linear-gradient(yellow, blue, green);
  color: pink;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

/* BUTTON HOVER */
.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(255, 126, 95, 0.4);
}

/* BUTTON CLICK */
.btn:active {
  transform: scale(0.97);
}

/* FORM GRID LAYOUT */
.form-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

 
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
}

/* MAKE SUBMIT FULL WIDTH */
.section:last-child {
  grid-column: span 2;
}

/* SECTION CARD STYLE */
.section {
  background:  linear-gradient(#667eea);
  padding: 15px;
  border-radius: 10px;
  border: 1px solid purple;
}

/* RESPONSIVE (for phone) */
@media (max-width: 768px) {
  .form-card {
    grid-template-columns: 1fr;
  }

  .section:last-child {
    grid-column: span 1;
  }
}
/* background image */
.page-bg {
  background-image: url('src/assets/images/teacher.jpg');
  background-size: cover;
  background-position: center;
  position: relative;
}
.page-bg::before {
  content: '';
  position: absolute;

}
/* FORM CARD */
.form-control {
  padding: 10px;
  border: 1px solid purple;
  border-radius: 8px;
  outline: none;
  transition: 0.3s;
}
.form-card{
  max-width: 1000px;
  margin: auto;
  padding: 35px;
border-radius: 14px;
  background: rgb(255, 255, 255);

}
.section-title{
font-size: 20px;
font-weight: 600;
color: pink;
}
.form-label{
  font-size: 18px;
  font-weight: 600;
}
.form-control,
.form-select{
  font-size: 16px;
  padding: 10px;
  border-radius: 12px;
  border: none;
  background: rgb(255, 255, 255);
}
.btn-primary{
  background-color: greenyellow;
  border: none;
  font-weight: 600;
  border-radius: 10px;
}
</style>