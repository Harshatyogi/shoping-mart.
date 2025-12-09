import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Profile() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="page">
        <h1>You are not logged in.</h1>
        <Link to="/auth" className="btn-primary">
          Login / Signup
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>My Profile</h1>
      <div className="profile-card">
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>Order history feature can be added later (needs backend).</p>
      </div>
    </div>
  );
}

export default Profile;
