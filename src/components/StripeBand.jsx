function StripeBand({ colors = ["#D9A5B3", "#2C4A3B"], height = "h-6" }) {
  return (
    <div className={`w-full ${height} flex`}>
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="flex-1"
          style={{ backgroundColor: colors[i % colors.length] }}
        />
      ))}
    </div>
  )
}

export default StripeBand