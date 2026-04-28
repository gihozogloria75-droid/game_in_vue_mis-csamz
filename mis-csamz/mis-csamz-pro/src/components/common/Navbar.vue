<template>
    <v-app-bar flat color="white" class="px-5 navbar">
        <!-- LOGO-->
         <router-link to="/" class="logo">MIS-COLLEGIO SANTO ANTONIO MARIA ZACCARIA</router-link>

         <v-spacer></v-spacer>

         <!-- MENU-->
          <div class="menu d-flex align-items-center">
            <router-link to="/" class="nav-item">Home</router-link>
            <router-link to="/student" class="nav-item">Students</router-link>
            <router-link to="/staffMembers" class="nav-item">Staff members</router-link>
            <router-link to="/parents" class="nav-item">Parents</router-link>
            <router-link to="/it" class="nav-item">IT</router-link>
            <router-link to="/dashboard" class="nav-item">Dashboard</router-link>
          </div>

          <v-spacer></v-spacer>

          <!-- LOGIN BUTTON-->
           <router-link to="/login">
            <v-btn class="login-btn">
                Login
            </v-btn>
           </router-link>

    </v-app-bar>
</template>

<style scoped>
.logo{
    font-weight: bold;
    font-size: 18px;
    text-decoration: none;
    color:#0b2c4d;
}
/* NAV ITEMS */
.nav-item{
    margin: 0 15px;
    text-decoration: none;
    color: #333;
    font-weight: 500;
}
.nav-item:hover{
    color:aquamarine;
}

/*  ACTIVE LINK*/
.router-link-active{
    color:aquamarine;
    border-bottom: 2px solid #b08d57;
}
/*  LOGIN BUTTON*/
.login-btn{
    background: #b08d57;
    color:white ;
}
</style>