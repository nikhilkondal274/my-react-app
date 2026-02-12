

import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'



const App = () => {

  const users =[
    {img:'https://plus.unsplash.com/premium_photo-1673976276813-4ad7ea41dfb8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    color:'orange',
    tag:'Satisfied'
    },

    {img:'https://images.unsplash.com/photo-1696453424412-fe6ea4b2db54?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    color:'lightpink',
    tag:'Underserved'},

    {img:'https://plus.unsplash.com/premium_photo-1742859699528-668fff85be32?q=80&w=666&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    color:'RoyalBlue',
    tag:'Underbanked'},

    {img:'https://images.unsplash.com/photo-1635931109609-745f67ecd7c5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    color:'Green',
    tag:'New Joiner'},

  ]


  return (
    <div >
      {/* <Section1 users={users}/> */}
      <Section2/>
    </div>
  )
}

export default App
