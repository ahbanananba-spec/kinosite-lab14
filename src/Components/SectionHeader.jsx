export default function SectionHeader({ title, subtitle, align="left" }) {
  return <div style={{textAlign:align, margin:"30px 0 15px", color:"white"}}><h2>{title}</h2><p style={{opacity:0.7}}>{subtitle}</p></div>
}