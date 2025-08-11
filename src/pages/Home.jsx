import React from 'react'
import Menu from '../components/menu/Menu'
import Banner from '../components/banner/Banner'
import Work from '../components/work/Work'
import Project from '../components/project/Project'
import Client from '../components/client/Client'
import Acc from '../components/acc/Acc'

const Home = () => {
  return (
   <>
     <Menu/>
    <Banner/>
    <Work/>
    <Project/>
    <Client/>
    <Acc/>
   </>
  )
}

export default Home