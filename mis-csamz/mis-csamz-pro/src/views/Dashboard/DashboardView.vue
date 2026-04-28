<template>
    <div class="dashboard-page">
        <!--NAVBAR-->
        <div class="navbar">
            <div class="logo"> MIS SYSTEM</div>

            <div>
                <!--show logged user-->
                <span>{{ user.name }} {{ user.role }}</span>

                <!--Logout Button-->
                <button @click="logout">logout</button>
            </div>
        </div>

        <!--BODY-->
        <div class="body">

            <!--USER INFO CARD-->
            <div class="card">
                <h2>WELCOME <b> {{ user.name }} </b> </h2>
            <p>You are logged in as <b>{{ user.role }}</b></p>
            </div>
        </div>

        <!--FOOTER-->
        <div>
            &copy; 2026 MIS COLLEGIO SANTO ANTONIO MARIA ZACCARIA
        </div>

    </div>
</template>
<script setup>
import { onMounted, ref } from 'vue'

const user = ref({
    name: "",
    role: ""
})

/* LOAD USER  FROM LOCAL STORAGE*/
onMounted(() =>{
    const savedUser = localStorage.getItem("user")

    if(savedUser){
        user.value = JSON.parse(savedUser)
    }
} 
)

//LOGOUT FUCTION
function logout(){
    localStorage.removeItem("user")
    window.location.href = "/login"
}
</script>