import RightCardContent from './RightCardContent'

const RightCard = ({ image, title, number }) => {
  return (
    <div className="relative w-63 h-105 rounded-3xl overflow-hidden flex-shrink-0">
      <img className="h-full w-full object-cover" src={image} />

      <RightCardContent title={title} number={number} />
    </div>
  )
}

export default RightCard