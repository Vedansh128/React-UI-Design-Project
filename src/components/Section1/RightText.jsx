// // import React from 'react'
// // import RightCard from './RightCard'

// // const RightText = () => {

    
// //   return (
// //     <div className='h-full flex gap-8 flex-nowrap p-4 w-3/4 '>
// //       <RightCard  />
// //       <RightCard  />
// //       <RightCard  />
   
// //     </div>
// //   )
// // }

// // export default RightText

// import React from 'react'
// import RightCard from './RightCard'

// const images = [
//   'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?w=600',
//   'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600',
//   ''
// ]

// const RightText = () => {
//   return (
//     <div className="h-full flex gap-8 p-4 w-3/4">
//       {images.map((img, index) => (
//         <RightCard key={index} image={img} />
//       ))}
//     </div>
//   )
// }

// export default RightText

import RightCard from './RightCard'

const cards = [
  {
    image: 'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?w=600',
    title: 'Satisfied',
    number: '01'
  },
  {
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600',
    title: 'Underserved',
    number: '02'
  },
  {
    image: 'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Underbanked',
    number: '03'
  },
{
    image: 'https://plus.unsplash.com/premium_photo-1661589932346-20fb0a8c13e4?q=80&w=367&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Unsatisfied',
    number: '04'
  },
  {
    image: 'https://plus.unsplash.com/premium_photo-1661584050716-01a68df85411?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Sufficiently Served',
    number: '05'
  }
]

const RightText = () => {
  return (
     <div id="right-text"  className="w-3/4 overflow-x-auto">
    <div className="flex gap-8 p-1 w-3/4">
      {cards.map((card, index) => (
        <RightCard
          key={index}
          image={card.image}
          title={card.title}
          number={card.number}
        />
      ))}
    </div>
    </div>
  )
}

export default RightText
