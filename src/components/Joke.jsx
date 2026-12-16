function Joke({ joke, setNext }) {
  return (
    <div
      key={joke.id}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 520,
        padding: "36px 36px 28px",
        background: "#fff",
        borderRadius: 24,
        boxShadow: "0 20px 50px rgba(30,40,90,0.14)",
        border: "1px solid #eef0f6",
        fontFamily: "Segoe UI, Roboto, Arial, sans-serif",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      {/* Top gradient strip */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background: "linear-gradient(90deg, #ff9a3c, #ff5d73, #a96bff)",
        }}
      />

      {/* Header: emoji + label + categories */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 26,
            background: "linear-gradient(135deg, #fff3e0, #ffe0e6)",
            borderRadius: 16,
            flexShrink: 0,
          }}
        >
          😂
        </div>

        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#ff5d73",
            }}
          >
            Joke of the day
          </div>
          <div style={{ fontSize: 13, color: "#9aa1bd", marginTop: 2 }}>
            Smile more, stress less
          </div>
        </div>

        {joke?.categories?.length &&
          joke.categories.map((cat) => (
            <span
              key={cat}
              style={{
                marginLeft: "auto",
                padding: "4px 12px",
                fontSize: 12,
                textTransform: "capitalize",
                color: "#5a4bd6",
                background: "#efecff",
                borderRadius: 999,
              }}
            >
              {cat}
            </span>
          ))}
      </div>

      {/* Joke text */}
      <p
        style={{
          margin: "28px 0 0",
          fontSize: 24,
          fontWeight: 600,
          lineHeight: 1.5,
          letterSpacing: -0.2,
          color: "#1f2540",
        }}
      >
        {joke?.content}
      </p>

      {/* Footer */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 32,
          paddingTop: 18,
          borderTop: "1px solid #eef0f6",
        }}
      >
        <span style={{ fontSize: 13, color: "#9aa1bd" }}>Joke #{joke.id}</span>
        <span
          onClick={() => setNext((v) => v + 1)}
          style={{
            padding: "8px 18px",
            fontSize: 13,
            fontWeight: 600,
            color: "#fff",
            background: "linear-gradient(135deg, #ff9a3c, #ff5d73)",
            borderRadius: 999,
            cursor: "pointer",
            boxShadow: "0 8px 18px rgba(255,93,115,0.35)",
          }}
        >
          😄 Next joke
        </span>
      </div>
    </div>
  );
}

export default Joke;
