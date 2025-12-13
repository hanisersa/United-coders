import Header from './Header/header';
import TestimonialCards from './Card/card';

 import Image from "next/image";
import Nav from "../app/component/navbar2"
import SearchBar from '../app/component/SearchBar'
import Offer from '../app/component/OfferCard'
import Dest from '../app/component/DestinationCard'
export default function Home() {
  return (
   
       <div>
        <Nav/>
          <SearchBar />
          <Offer/>
          <Dest/>
       </div>     
     
  
    <>
      <Header />
      <TestimonialCards />
    </>
  );
}