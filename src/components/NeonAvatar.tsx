import avatarImage from "@/assets/avatar.jpg";

interface NeonAvatarProps {
  size?: "sm" | "md" | "lg";
}

const NeonAvatar = ({ size = "lg" }: NeonAvatarProps) => {
  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-20 h-20",
    lg: "w-40 h-40",
  };

  const paddingClasses = {
    sm: "p-0.5",
    md: "p-1",
    lg: "p-1.5",
  };

  return (
    <div className={`neon-ring ${paddingClasses[size]} animate-float`}>
      <div className={`${sizeClasses[size]} rounded-full overflow-hidden bg-background`}>
        <img
          src={avatarImage}
          alt="Profile avatar"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default NeonAvatar;
