export default function Profile() {
  return (
    <div style={{ paddingTop: "56px", background: "##FFFFFF", minHeight: "100vh" }}>
    
    
        <h2
          style={{
            fontSize: "18px",
            fontWeight: "400",
            lineHeight: "26px",
            color: "#1D2226",
            margin: 0,
          }}
        >
          Account Settings
        </h2>

      <div
        style={{
          background: "#fff",
          border: "1px solid #E5E7EB",
          borderRadius: "6px",
          marginTop: "16px",
          padding: "16px",
        }}
      >
  
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          
          <div style={{ position: "relative", width: "80px", height: "80px" }}>
            <img
              src="/assests/profile.png"
              alt="profile"
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
            <img
              src="/assests/camera.svg"
              alt="camera"
              style={{
                position: "absolute",
                bottom: "0",
                right: "0",
                width: "24px",
                height: "24px",
                background: "#fff",
                borderRadius: "50%",
                padding: "4px",
                boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
              }}
            />
          </div>

          {/* Profile Info */}
          <div>
            <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "600", color: "#1D2226" }}>
              Marry Doe
            </h3>
            <p style={{ margin: "4px 0 0", color: "#4B5563", fontSize: "14px" }}>
              Marry@Gmail.Com
            </p>
          </div>
        </div>

        {/* Profile Description */}
        <p
          style={{
            marginTop: "16px",
            color: "#374151",
            fontSize: "14px",
            lineHeight: "20px",
          }}
        >
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>
      </div>

      {/* Bottom Placeholder Section */}
      <div
        style={{
          marginTop: "16px",
          background: "#fff",
          border: "1px dashed #D1D5DB",
          borderRadius: "6px",
          height: "400px",
        }}
      ></div>
    </div>
  );
}
