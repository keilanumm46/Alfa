import React from "react";
import "./UserProfileCard.css";

type UserProfileCardProps = {
  name: string;
  email: string;
  profileImageUrl?: string;
};

export const UserProfileCard: React.FC<UserProfileCardProps> = ({
  name,
  email,
  profileImageUrl,
}) => {
  return (
    <div className="user-card">
      <img
        src={
          profileImageUrl && profileImageUrl.trim() !== ""
            ? profileImageUrl
            : "https://via.placeholder.com/100"
        }
        alt={name}
        className="profile-img"
      />
      <h3>{name}</h3>
      <p>{email}</p>
    </div>
  );
};
