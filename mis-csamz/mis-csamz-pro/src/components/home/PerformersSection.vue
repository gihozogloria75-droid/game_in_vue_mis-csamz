<template>
    <div class="container my-5 text-center">

        <!--TITLE-->
        <h2 class="section-title">NESA EXAMINATION RESULTS BEST PERFORMERS {{ year }}</h2>

        <p class="section-subtitle">
            Top 10 Students Performance Ranking
        </p>

        <!--GRID-->
        <div class="row g-4 mt-4">
            <div 
            class="col-lg-3 col-md-4 col-sm-6"
            v-for="(p,index) in sortedPerformers" :key="index"
            >
                <div class="card performer-card shadow-sm">
                    <!--IMAGE-->
                    <div class="image-container">
                        <img :src="getImage(p.image)" />
                    </div>

                    <!--RANKING-->
                    <span class="rank-badge"> #{{ index + 1 }} </span>
                </div>

                <!--CONTENT-->
                <div>
                    <h6 class="name">{{ p.name }}</h6>

                    <!--TRADE-->
                    <p 
                    class="trade"
                    :style="{color:tradeColors[p.trade]}">
                    {{ trades[p.trade] }}({{ p.trade }})
                    </p>

                    <!--SCORE-->
                    <p class="score">{{p.score}}%</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
//YEAR
const year = "2024-2025"

//ALL TRADES
const trades = {
    PLT: "Plumbing Technology",
    CSA: "Computer System and Architecture",
    SWD: "Software Development",
    WOT: "Wood Technology",
    BDC: "Building Construction"
}
//TRADE COLORS
const tradeColors = {
    CSA:"#0d6efd",
    SWD: "#198754",
    PLT: "#fd7e14",
    BDC: "#6f42c1",
    WOT: "#dc3545"
}
// DYNAMIC DAT(CAN COME FROM BACKEND LATER)
const performers = [
    {name:"GATETE",trade:"CSA", score:88, image:"0.jpg"},
    {name:"MANZI",trade:"SWD", score:92, image:"2.jpg"},
    {name:"MUTESI",trade:"WOT", score:90, image:"5.jpg"},
    {name:"INEZA",trade:"BDC", score:95, image:"4.jpg"},
    {name:"MUTESI",trade:"WOT", score:90, image:"5.jpg"},
    {name:"NIRERE",trade:"CSA", score:97, image:"6.jpg"},
    {name:"MURINDWA",trade:"SWD", score:91, image:"4.jpg"},
    {name:"KAGAME",trade:"PLT", score:89, image:"8.jpg"},
    {name:"KABERA",trade:"BDC", score:94, image:"9.jpg"},
    {name:"NSABIMANA",trade:"WOT", score:93, image:"10.jpg"},
    {name:"NIRERE",trade:"CSA", score:97, image:"7.jpg"},
    {name:"NIRERE",trade:"CSA", score:97, image:"7.jpg"},
]

//SORT BY SCORE(HIGHEST FIRST)
const sortedPerformers = [...performers].sort((a,b)=> b.score - a.score)

//IMAGE LOADER (VITE SAFE)
const getImage = (img) =>{
    return new URL(`../../assets/images/${img}`, import.meta.url).href
}

</script>

<style>
/* CARD*/
.performer-card{
    height:100%;
    border-radius: 12px;
    overflow: hidden;
    transition: 0.3s;
}
.performer-card:hover{
    transform: translateY(-6px) ;
}

/*IMAGE*/
.image-container{
    position: relative;
}
.image-container img{
    width: 100%;
    height: 220px;
    object-fit: cover;
}

/* RANK BADGE*/
.rank-badge{
    position: absolute;
    top:10px;
    left: 10px;
    background: #b08d57;
    color:white;
    padding: 6px 10px;
    font-size: 12px;
    font-weight: bold;
}

/*  TEXT*/
.name{
    font-weight: bold;
}
.trade{
    font-size: 14px;
    margin: 5px 0;
}
.score{
    color: #b08d57;
    font-weight: bold;
    font-size: 18px;
}

/* TITLES*/
.section-title{
    font-weight: bold;
}
.section-subtitle{
    color:gray;
}
</style>
