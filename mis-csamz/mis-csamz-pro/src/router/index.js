import { createRouter, createWebHistory } from "vue-router"

import MainLayout from "../layouts/MainLayout.vue"
import HomeView from "../views/HomeView.vue"
import StudentView from "../views/student/StudentView.vue"
import LoginView from "../views/Login/LoginView.vue"
import DashboardView from "../views/Dashboard/DashboardView.vue"
import StaffView from "../views/Staff/StaffView.vue"

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: HomeView
      },
     
      {
        path: 'staffMembers',
        name: 'staff',
        component: StaffView
      },
      {
        path: 'student',
        name: 'student',
      component: StudentView
      },
      {
        path: 'login',
        name: 'login',
        component: LoginView
      },
      {
        path: 'dashboard',
        name: 'dashboard',
        component: DashboardView
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router