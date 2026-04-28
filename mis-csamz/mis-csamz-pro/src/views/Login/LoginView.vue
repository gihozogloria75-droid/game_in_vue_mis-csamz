<template>
    <div class="login-page">
        <div class="overlay">
            <div class="container d-flex justify-content-center align-items-center">
                <div class="login-card">
                    <h2 class="title">MIS LOGIN</h2>

                    <select v-model="userType" class="input">
                        <option disabled value="">Select User Type</option>
                        <option value="student">Student</option>
                        <option value="staff">Staff</option>
                    </select>

                    <input
                        v-model="username"
                        type="text"
                        class="input"
                        :placeholder="
                        userType === 'student'
                        ? 'Student Code (e.g 2026PLT010)'
                        : 'Email or Phone'"
                    />

                    <input
                        v-model="password"
                        class="input"
                        type="password"
                        placeholder="Enter Password"
                    />

                    <button class="btn" @click="loginUser">
                        Login
                    </button>

                    <div class="links">
                        <router-link to="">
                            Forgot Password?
                        </router-link>

                        <router-link to="/student">
                            Student Registration
                        </router-link>

                        <router-link to="/staff members">
                            Staff Registration
                        </router-link>

                    </div>

                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const userType = ref("")
const username = ref("")
const password = ref("")

//VALIDATION CHECKING
function loginUser(){
    if(!userType.value || !username.value || !password.value){
        alert("please fill All Fields");
    }
    //create user session object
    const user = {
        name: username.value,
        role: userType.value === "student" ? "student" : "staff"
    }

    // save  user in browser(session)
    localStorage.setItem("user",JSON.stringify(user))
    alert("Login Successful!!!!")

    window.location.href = "/dashboard"

}
</script>

<style>
.login-page{
    height:100vh;
    width:100%;
    position:relative;
    background: url("src/assets/images/signin.jpg") center/cover no-repeat;
    font-family:"Poppins", sans-serif;
}

.overlay{
    position:fixed;
    inset:2;
    background: peru;
    z-index:1;
}

.container{
    position:relative;
    z-index:2;
    height:100%;
}

.login-card{
    width:320px;
    background: pink;
    padding:20px;
    border-radius:15px;
    text-align:center;
}

.title{
    font-weight:bold;
    color: purple;
    margin-bottom:19px;
}

.input{
    width:100%;
    padding:10px;
    margin:20px 0;
    border-radius:10px;
    border:1px solid #ccc;
}

.btn{
    width:100%;
    padding:10px;
    background: rgb(red, green, blue);
    color: pink;
    border:none;
    border-radius:10px;
    cursor:pointer;
    font-weight:bold;
}

.btn:hover{
    color:rgb(red, green, blue);
}

.links{
    margin-top:12px;
    font-size:20px;
}

.links a{
    display:block;
    margin-top:6px;
    color: purple;
    text-decoration:none;
}
</style>