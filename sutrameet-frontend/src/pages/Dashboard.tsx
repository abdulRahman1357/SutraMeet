export default function Dashboard() {
  return (
    <div style={styles.container}>
      <h1>Student Dashboard</h1>

      <p>Welcome 👋</p>

      <button style={styles.btn}>View Attendance</button>
      <button style={styles.btn}>Join Meeting</button>
      <button style={styles.btn}>Raise Issue</button>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
  },
  btn: {
    display: "block",
    margin: "10px 0",
    padding: "10px",
  },
};