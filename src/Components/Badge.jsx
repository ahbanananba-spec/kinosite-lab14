export default function Badge({ label, colorScheme="green" }) {
  const colors = { green:"#16a34a", red:"#dc2626", yellow:"#ca8a04" }
  return <span style={{background:colors[colorScheme], color:"white", padding:"2px 8px", borderRadius:"4px", fontSize:"12px"}}>{label}</span>
}