function UserCard({ user }) {
  return (
    <div className="user-card">
      <img src={user.avatar_url} alt={user.login} />

      <h2>{user.name || "No Name"}</h2>

      <p className="username">@{user.login}</p>

      <p className="bio">
        {user.bio || "No bio available"}
      </p>

      <div className="info">
        <div>
          <h3>{user.public_repos}</h3>
          <p>Repositories</p>
        </div>

        <div>
          <h3>{user.followers}</h3>
          <p>Followers</p>
        </div>

        <div>
          <h3>{user.following}</h3>
          <p>Following</p>
        </div>
      </div>

      <p className="location">
        📍 {user.location || "Location Not Available"}
      </p>

      <a
        href={user.html_url}
        target="_blank"
        rel="noreferrer"
        className="profile-btn"
      >
        View GitHub Profile
      </a>
    </div>
  );
}

export default UserCard;