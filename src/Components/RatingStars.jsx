export default function RatingStars({ score, reviewsCount }) {
  return <div style={{fontSize:"13px"}}>⭐ {score}/5 <small style={{opacity:0.7}}>({reviewsCount} отзывов)</small></div>
}