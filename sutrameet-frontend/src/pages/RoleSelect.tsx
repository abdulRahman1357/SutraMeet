import { useNavigate } from "react-router-dom";

export default function RoleSelect() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h1>Role Select</h1>

      <button style={styles.btn} onClick={() => navigate("/login")}>
        Student
      </button>

      <button style={styles.btn} onClick={() => navigate("/login")}>
        Admin
      </button>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    gap: "20px",
    marginTop: "100px",
  },
  btn: {
    padding: "10px 20px",
    cursor: "pointer",
  },
};