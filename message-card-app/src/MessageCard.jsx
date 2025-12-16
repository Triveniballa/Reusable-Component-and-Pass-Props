function MessageCard(props) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{props.title}</h3>
      <p style={styles.message}>{props.message}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    width: "250px",
    margin: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
  },
  title: {
    color: "#2c3e50",
    marginBottom: "8px",
  },
  message: {
    color: "#555",
  },
};

export default MessageCard;
