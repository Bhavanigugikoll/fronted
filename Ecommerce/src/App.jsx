import React from 'react'
import Body from "./components/Body"
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Image from './components/Image'
import "./App.css"
const App = () => {
  return (
    <div>
      <Navbar />
      <Image/>
      <div className='cards'>
        <Body  img="https://cpimg.tistatic.com/5823452/b/4/kids-net-long-purple-gown.jpg" name="purple frock" price="₹1000"/>
      <Body  img="https://assets.ajio.com/medias/sys_master/root/20231025/kvR6/65386e4eddf779151956518c/-473Wx593H-466742795-pink-MODEL.jpg"  name="pink frock" price="₹850"/>
       <Body  img="https://stanwellskids.in/cdn/shop/products/limereenandbottlegreen.jpg?v=1705778648%22" name="green frock" price="₹700"/>
      <Body  img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCcxcZsk_Ytj5HqCUX9OwWPrNfVqcJjQYZEA&s%22" name="blue frock" price="₹950"/>

       <Body  img="https://image.cdn.shpy.in/286321/1679738476943_81NbytmQ94LUL15002.jpeg?width=600&format=webp" name="white cord set" price="₹900"/>
      <Body  img="https://www.pinkblueindia.com/wp-content/uploads/2024/04/boys-sherwani-dress-with-dhothi-for-festive-2.jpg" name="dothi set" price="₹800"/>
      <Body img="https://frookoon.in/wp-content/uploads/2023/11/lzxjd_512.webp" name="cotton set" price="₹500"/>
      <Body img="https://kidscuddles.com/cdn/shop/files/IMG-20240831-WA0005.jpg?v=1760436657&width=1445" name="jocket set" price="₹1200"/>
       
      
      </div>
<Footer/>
      
    </div>
  )
}
export default App